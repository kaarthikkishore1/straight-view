import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

import {
  initDatabase,
  insertApplication,
  insertFile,
  updateApplicationEmailStatus,
  getApplicationById,
  getFilesByApplicationId,
  getAllApplications,
} from './db.js';

import {
  sendCompanyNotification,
  sendApplicantConfirmation,
  sendHireNotification,
  verifyEmailConnection,
} from './emailService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Serve uploaded files statically
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// ── Multer Configuration ───────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Create per-application folder
    const appId = req.applicationId || uuidv4();
    req.applicationId = appId;
    const appDir = path.join(uploadsDir, appId);
    if (!fs.existsSync(appDir)) {
      fs.mkdirSync(appDir, { recursive: true });
    }
    cb(null, appDir);
  },
  filename: (req, file, cb) => {
    // Preserve original extension, prepend timestamp for uniqueness
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_\-]/g, '_')
      .substring(0, 50);
    const storedName = `${Date.now()}_${baseName}${ext}`;
    cb(null, storedName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedMimes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'application/zip',
    'application/x-zip-compressed',
    'text/plain',
  ];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`File type not allowed: ${file.mimetype}`), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB per file
    files: 6, // 1 resume + 5 extra
  },
});

const uploadFields = upload.fields([
  { name: 'resume', maxCount: 1 },
  { name: 'extraFiles', maxCount: 5 },
]);

// ── API Routes ─────────────────────────────────────────────

/**
 * POST /api/applications
 * Submit a new job application with file uploads
 */
app.post('/api/applications', (req, res, next) => {
  // Pre-generate application ID so multer stores files in the right folder
  req.applicationId = uuidv4();
  next();
}, uploadFields, async (req, res) => {
  try {
    const {
      fullName, email, phone, coverLetter,
      experience, relevantSkills,
      jobId, jobTitle, company,
    } = req.body;

    // ── Server-side Validation ─────────────────────────────
    const errors = {};
    if (!fullName?.trim()) errors.fullName = 'Full name is required';
    if (!email?.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Invalid email address';
    if (!phone?.trim()) errors.phone = 'Phone number is required';
    else if (!/^[\d\s\-\+\(\)]{7,}$/.test(phone)) errors.phone = 'Invalid phone number';
    if (!coverLetter?.trim()) errors.coverLetter = 'Cover letter is required';
    if (!req.files?.resume?.[0]) errors.resume = 'Resume is required';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    // ── Process Files ──────────────────────────────────────
    const resumeFile = req.files.resume[0];
    const extraFiles = req.files.extraFiles || [];
    const allFiles = [resumeFile, ...extraFiles];

    // Store file records in DB
    allFiles.forEach(f => {
      const fileId = uuidv4();
      insertFile({
        id: fileId,
        application_id: req.applicationId,
        original_name: f.originalname,
        stored_name: f.filename,
        file_path: f.path,
        file_size: f.size,
        mime_type: f.mimetype,
      });
    });

    // ── Store Application in Database ──────────────────────
    const applicationData = {
      id: req.applicationId,
      job_id: jobId || null,
      job_title: jobTitle || null,
      company: company || null,
      full_name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      cover_letter: coverLetter.trim(),
      experience: experience || null,
      relevant_skills: relevantSkills || null,
      resume_path: resumeFile.path,
      resume_original_name: resumeFile.originalname,
      extra_files: JSON.stringify(extraFiles.map(f => ({
        name: f.originalname,
        path: f.path,
        size: f.size,
      }))),
      status: 'submitted',
      applied_at: new Date().toISOString(),
    };

    insertApplication(applicationData);

    // ── Send Emails (concurrent) ───────────────────────────
    const filePaths = allFiles.map(f => ({
      originalName: f.originalname,
      storedPath: f.path,
    }));

    let emailStatus = { company: false, applicant: false };

    try {
      // Send both emails concurrently
      const [companyResult, applicantResult] = await Promise.allSettled([
        sendCompanyNotification(applicationData, filePaths),
        sendApplicantConfirmation(applicationData),
      ]);

      emailStatus.company = companyResult.status === 'fulfilled';
      emailStatus.applicant = applicantResult.status === 'fulfilled';

      if (companyResult.status === 'rejected') {
        console.error('❌ Failed to send company email:', companyResult.reason?.message);
      }
      if (applicantResult.status === 'rejected') {
        console.error('❌ Failed to send applicant email:', applicantResult.reason?.message);
      }

      // Update email status in DB
      updateApplicationEmailStatus(req.applicationId, emailStatus.company, emailStatus.applicant);
    } catch (emailErr) {
      console.error('❌ Email sending error:', emailErr.message);
    }

    // ── Respond ────────────────────────────────────────────
    console.log(`✅ Application ${req.applicationId} submitted by ${fullName} (${email})`);
    console.log(`   📧 Company email: ${emailStatus.company ? 'SENT' : 'FAILED'}`);
    console.log(`   📧 Applicant email: ${emailStatus.applicant ? 'SENT' : 'FAILED'}`);

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      applicationId: req.applicationId,
      emailStatus,
    });

  } catch (error) {
    console.error('❌ Application submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit application. Please try again.',
      error: error.message,
    });
  }
});

/**
 * GET /api/applications
 * List all applications (for admin/dashboard)
 */
app.get('/api/applications', (req, res) => {
  try {
    const applications = getAllApplications();
    res.json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * GET /api/applications/:id
 * Get a single application with its files
 */
app.get('/api/applications/:id', (req, res) => {
  try {
    const application = getApplicationById(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    const files = getFilesByApplicationId(req.params.id);
    res.json({ success: true, application, files });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/hire
 * Submit a hire request for a freelancer
 */
app.post('/api/hire', async (req, res) => {
  try {
    const {
      clientName, clientEmail, clientPhone,
      projectTitle, projectDescription,
      budget, timeline, requiredSkills,
      freelancerName, freelancerTitle, freelancerRate, freelancerSkills,
    } = req.body;

    // Server-side validation
    const errors = {};
    if (!clientName?.trim()) errors.clientName = 'Name is required';
    if (!clientEmail?.trim()) errors.clientEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(clientEmail)) errors.clientEmail = 'Invalid email';
    if (!clientPhone?.trim()) errors.clientPhone = 'Phone is required';
    if (!projectTitle?.trim()) errors.projectTitle = 'Project title is required';
    if (!projectDescription?.trim()) errors.projectDescription = 'Description is required';
    if (!budget?.trim()) errors.budget = 'Budget is required';
    if (!timeline?.trim()) errors.timeline = 'Timeline is required';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    // Send hire notification email
    let emailSent = false;
    try {
      await sendHireNotification(req.body);
      emailSent = true;
      console.log(`✅ Hire request sent: ${clientName} wants to hire ${freelancerName}`);
    } catch (emailErr) {
      console.error('❌ Failed to send hire email:', emailErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Hire request submitted successfully!',
      emailSent,
    });

  } catch (error) {
    console.error('❌ Hire request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit hire request. Please try again.',
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ── Error Handler ──────────────────────────────────────────
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large. Maximum size is 10MB.',
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many files. Maximum 6 files allowed.',
      });
    }
    return res.status(400).json({ success: false, message: err.message });
  }
  if (err.message?.includes('File type not allowed')) {
    return res.status(400).json({ success: false, message: err.message });
  }
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ── Start Server ───────────────────────────────────────────
async function startServer() {
  // Initialize database first
  await initDatabase();

  app.listen(PORT, async () => {
    console.log('');
    console.log('  ╔═══════════════════════════════════════════════╗');
    console.log('  ║     🚀 Straight View API Server              ║');
    console.log(`  ║     📡 Running on http://localhost:${PORT}       ║`);
    console.log('  ╚═══════════════════════════════════════════════╝');
    console.log('');

    // Verify email connection
    await verifyEmailConnection();
    console.log('');
  });
}

startServer().catch(err => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});
