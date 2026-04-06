import nodemailer from 'nodemailer';
import path from 'path';

// Create reusable transporter
let transporter = null;

export function initializeTransporter() {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return transporter;
}

/**
 * Send email notification to the company with applicant details + file attachments
 */
export async function sendCompanyNotification(applicationData, filePaths) {
  if (!transporter) initializeTransporter();

  const {
    full_name, email, phone, cover_letter,
    experience, relevant_skills, job_title, company,
  } = applicationData;

  // Build attachments from uploaded files
  const attachments = filePaths.map(fp => ({
    filename: fp.originalName,
    path: fp.storedPath,
  }));

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 680px; margin: 0 auto; background: #0a0a14; color: #e2e8f0; border-radius: 16px; overflow: hidden; border: 1px solid rgba(168, 85, 247, 0.2);">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); padding: 32px 40px;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #ffffff;">📩 New Application Received</h1>
        <p style="margin: 8px 0 0; font-size: 14px; color: rgba(255,255,255,0.85);">Straight View Freelancing Platform</p>
      </div>

      <!-- Job Info -->
      <div style="padding: 28px 40px 0;">
        <div style="background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.2); border-radius: 12px; padding: 18px 22px; margin-bottom: 24px;">
          <p style="margin: 0 0 4px; font-size: 13px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px;">Position Applied For</p>
          <p style="margin: 0; font-size: 18px; font-weight: 700; color: #c084fc;">${job_title || 'N/A'}</p>
          <p style="margin: 4px 0 0; font-size: 14px; color: #94a3b8;">${company || 'N/A'}</p>
        </div>
      </div>

      <!-- Applicant Details -->
      <div style="padding: 0 40px 28px;">
        <h2 style="font-size: 16px; font-weight: 700; color: #22d3ee; margin: 0 0 16px; text-transform: uppercase; letter-spacing: 0.5px;">Applicant Details</h2>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; width: 140px; vertical-align: top;">Full Name</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0; font-weight: 600;">${full_name}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; vertical-align: top;">Email</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #22d3ee;">
              <a href="mailto:${email}" style="color: #22d3ee; text-decoration: none;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; vertical-align: top;">Phone</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; vertical-align: top;">Experience</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0;">${experience || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; vertical-align: top;">Skills</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0;">${relevant_skills || 'Not specified'}</td>
          </tr>
        </table>
      </div>

      <!-- Cover Letter -->
      <div style="padding: 0 40px 28px;">
        <h2 style="font-size: 16px; font-weight: 700; color: #22d3ee; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.5px;">Cover Letter</h2>
        <div style="background: rgba(30, 41, 59, 0.5); border: 1px solid rgba(148, 163, 184, 0.1); border-radius: 10px; padding: 20px; font-size: 14px; line-height: 1.7; color: #cbd5e1; white-space: pre-wrap;">${cover_letter}</div>
      </div>

      <!-- Attachments Info -->
      ${attachments.length > 0 ? `
      <div style="padding: 0 40px 28px;">
        <h2 style="font-size: 16px; font-weight: 700; color: #22d3ee; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.5px;">📎 Attached Documents (${attachments.length})</h2>
        <div style="background: rgba(34, 211, 238, 0.05); border: 1px solid rgba(34, 211, 238, 0.15); border-radius: 10px; padding: 14px 18px;">
          ${attachments.map(a => `<p style="margin: 4px 0; font-size: 13px; color: #94a3b8;">📄 ${a.filename}</p>`).join('')}
        </div>
      </div>
      ` : ''}

      <!-- Footer -->
      <div style="background: rgba(15, 23, 42, 0.6); padding: 20px 40px; border-top: 1px solid rgba(148, 163, 184, 0.1); text-align: center;">
        <p style="margin: 0; font-size: 12px; color: #64748b;">This email was automatically sent by Straight View Freelancing Platform</p>
        <p style="margin: 6px 0 0; font-size: 12px; color: #64748b;">© ${new Date().getFullYear()} Straight View. All rights reserved.</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"Straight View Platform" <${process.env.SMTP_USER}>`,
    to: process.env.COMPANY_EMAIL,
    subject: `📩 New Application: ${full_name} — ${job_title || 'General Application'}`,
    html: htmlContent,
    attachments,
  };

  return transporter.sendMail(mailOptions);
}

/**
 * Send confirmation email to the applicant
 */
export async function sendApplicantConfirmation(applicationData) {
  if (!transporter) initializeTransporter();

  const { full_name, email, job_title, company } = applicationData;
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 680px; margin: 0 auto; background: #0a0a14; color: #e2e8f0; border-radius: 16px; overflow: hidden; border: 1px solid rgba(168, 85, 247, 0.2);">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%); padding: 40px; text-align: center;">
        <div style="font-size: 48px; margin-bottom: 12px;">✅</div>
        <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #ffffff;">Application Submitted Successfully!</h1>
      </div>

      <!-- Body -->
      <div style="padding: 36px 40px;">
        <p style="font-size: 16px; color: #e2e8f0; line-height: 1.7; margin: 0 0 20px;">
          Hi <strong style="color: #c084fc;">${full_name}</strong>,
        </p>
        
        <p style="font-size: 15px; color: #cbd5e1; line-height: 1.7; margin: 0 0 24px;">
          Thank you for applying to <strong style="color: #22d3ee;">${job_title || 'the open position'}</strong>${company ? ` at <strong style="color: #22d3ee;">${company}</strong>` : ''} through Straight View. Your application has been received and is now under review.
        </p>

        <!-- What's Next -->
        <div style="background: rgba(168, 85, 247, 0.06); border: 1px solid rgba(168, 85, 247, 0.15); border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h2 style="font-size: 16px; font-weight: 700; color: #c084fc; margin: 0 0 16px;">📋 What Happens Next?</h2>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; align-items: flex-start; gap: 12px;">
              <span style="background: rgba(34, 211, 238, 0.15); color: #22d3ee; font-size: 12px; font-weight: 700; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; flex-shrink: 0;">1</span>
              <p style="margin: 0; font-size: 14px; color: #94a3b8; line-height: 1.6;">Your application and resume are being reviewed by the hiring team.</p>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 12px;">
              <span style="background: rgba(34, 211, 238, 0.15); color: #22d3ee; font-size: 12px; font-weight: 700; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; flex-shrink: 0;">2</span>
              <p style="margin: 0; font-size: 14px; color: #94a3b8; line-height: 1.6;">If shortlisted, you will be contacted for the next steps within 5-7 business days.</p>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 12px;">
              <span style="background: rgba(34, 211, 238, 0.15); color: #22d3ee; font-size: 12px; font-weight: 700; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; flex-shrink: 0;">3</span>
              <p style="margin: 0; font-size: 14px; color: #94a3b8; line-height: 1.6;">Keep an eye on your email and phone for updates.</p>
            </div>
          </div>
        </div>

        <!-- Application Summary -->
        <div style="background: rgba(30, 41, 59, 0.5); border: 1px solid rgba(148, 163, 184, 0.1); border-radius: 12px; padding: 20px; margin-bottom: 28px;">
          <h3 style="font-size: 14px; font-weight: 700; color: #22d3ee; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.5px;">Application Summary</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-size: 13px; color: #64748b; width: 120px;">Position</td>
              <td style="padding: 8px 0; font-size: 13px; color: #e2e8f0; font-weight: 600;">${job_title || 'General Application'}</td>
            </tr>
            ${company ? `
            <tr>
              <td style="padding: 8px 0; font-size: 13px; color: #64748b;">Company</td>
              <td style="padding: 8px 0; font-size: 13px; color: #e2e8f0;">${company}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 8px 0; font-size: 13px; color: #64748b;">Status</td>
              <td style="padding: 8px 0; font-size: 13px; color: #22c55e; font-weight: 600;">✅ Submitted</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-size: 13px; color: #64748b;">Date</td>
              <td style="padding: 8px 0; font-size: 13px; color: #e2e8f0;">${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
            </tr>
          </table>
        </div>

        <!-- CTA -->
        <div style="text-align: center; margin-bottom: 8px;">
          <a href="${frontendUrl}/dashboard" style="display: inline-block; padding: 14px 36px; background: linear-gradient(135deg, #a855f7, #06b6d4); color: #0a0a14; font-weight: 700; font-size: 14px; text-decoration: none; border-radius: 50px;">View Dashboard →</a>
        </div>
      </div>

      <!-- Footer -->
      <div style="background: rgba(15, 23, 42, 0.6); padding: 24px 40px; border-top: 1px solid rgba(148, 163, 184, 0.1); text-align: center;">
        <p style="margin: 0 0 8px; font-size: 13px; color: #94a3b8;">Need help? Reply to this email or contact us at</p>
        <p style="margin: 0 0 12px;">
          <a href="mailto:straightview.freelance@gmail.com" style="color: #22d3ee; text-decoration: none; font-size: 13px;">straightview.freelance@gmail.com</a>
        </p>
        <p style="margin: 0; font-size: 11px; color: #475569;">© ${new Date().getFullYear()} Straight View Freelancing Platform. All rights reserved.</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"Straight View" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `✅ Application Received — ${job_title || 'Your Application'} | Straight View`,
    html: htmlContent,
  };

  return transporter.sendMail(mailOptions);
}

/**
 * Send hire request notification to the company
 */
export async function sendHireNotification(hireData) {
  if (!transporter) initializeTransporter();

  const {
    clientName, clientEmail, clientPhone,
    projectTitle, projectDescription,
    budget, timeline, requiredSkills,
    freelancerName, freelancerTitle, freelancerRate, freelancerSkills,
  } = hireData;

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 680px; margin: 0 auto; background: #0a0a14; color: #e2e8f0; border-radius: 16px; overflow: hidden; border: 1px solid rgba(168, 85, 247, 0.2);">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #a855f7 0%, #06b6d4 100%); padding: 32px 40px;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #ffffff;">🤝 New Hire Request</h1>
        <p style="margin: 8px 0 0; font-size: 14px; color: rgba(255,255,255,0.85);">Straight View Freelancing Platform</p>
      </div>

      <!-- Freelancer Info -->
      <div style="padding: 28px 40px 0;">
        <div style="background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.2); border-radius: 12px; padding: 18px 22px; margin-bottom: 24px;">
          <p style="margin: 0 0 4px; font-size: 13px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px;">Freelancer Requested</p>
          <p style="margin: 0; font-size: 18px; font-weight: 700; color: #c084fc;">${freelancerName}</p>
          <p style="margin: 4px 0 0; font-size: 14px; color: #94a3b8;">${freelancerTitle} · $${freelancerRate}/hr</p>
          <p style="margin: 4px 0 0; font-size: 13px; color: #64748b;">Skills: ${freelancerSkills}</p>
        </div>
      </div>

      <!-- Project Details -->
      <div style="padding: 0 40px 28px;">
        <h2 style="font-size: 16px; font-weight: 700; color: #22d3ee; margin: 0 0 16px; text-transform: uppercase; letter-spacing: 0.5px;">Project Details</h2>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; width: 140px; vertical-align: top;">Project Title</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0; font-weight: 600;">${projectTitle}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; vertical-align: top;">Budget</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #22d3ee; font-weight: 600;">${budget}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; vertical-align: top;">Timeline</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0;">${timeline}</td>
          </tr>
          ${requiredSkills ? `
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; vertical-align: top;">Additional Skills</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0;">${requiredSkills}</td>
          </tr>
          ` : ''}
        </table>
      </div>

      <!-- Project Description -->
      <div style="padding: 0 40px 28px;">
        <h2 style="font-size: 16px; font-weight: 700; color: #22d3ee; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.5px;">Project Description</h2>
        <div style="background: rgba(30, 41, 59, 0.5); border: 1px solid rgba(148, 163, 184, 0.1); border-radius: 10px; padding: 20px; font-size: 14px; line-height: 1.7; color: #cbd5e1; white-space: pre-wrap;">${projectDescription}</div>
      </div>

      <!-- Client Details -->
      <div style="padding: 0 40px 28px;">
        <h2 style="font-size: 16px; font-weight: 700; color: #22d3ee; margin: 0 0 16px; text-transform: uppercase; letter-spacing: 0.5px;">Client Information</h2>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8; width: 140px;">Name</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0; font-weight: 600;">${clientName}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8;">Email</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #22d3ee;">
              <a href="mailto:${clientEmail}" style="color: #22d3ee; text-decoration: none;">${clientEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 13px; color: #94a3b8;">Phone</td>
            <td style="padding: 12px 16px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); font-size: 14px; color: #e2e8f0;">${clientPhone}</td>
          </tr>
        </table>
      </div>

      <!-- Footer -->
      <div style="background: rgba(15, 23, 42, 0.6); padding: 20px 40px; border-top: 1px solid rgba(148, 163, 184, 0.1); text-align: center;">
        <p style="margin: 0; font-size: 12px; color: #64748b;">This email was automatically sent by Straight View Freelancing Platform</p>
        <p style="margin: 6px 0 0; font-size: 12px; color: #64748b;">© ${new Date().getFullYear()} Straight View. All rights reserved.</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"Straight View Platform" <${process.env.SMTP_USER}>`,
    to: process.env.COMPANY_EMAIL,
    subject: `🤝 Hire Request: ${clientName} wants to hire ${freelancerName} — ${projectTitle}`,
    html: htmlContent,
    replyTo: clientEmail,
  };

  return transporter.sendMail(mailOptions);
}

/**
 * Verify SMTP connection on startup
 */
export async function verifyEmailConnection() {
  if (!transporter) initializeTransporter();
  try {
    await transporter.verify();
    console.log('✅ SMTP connection verified — emails ready');
    return true;
  } catch (err) {
    console.warn('⚠️  SMTP connection failed:', err.message);
    console.warn('   Emails will be queued but may fail to send.');
    console.warn('   Please check your SMTP_USER and SMTP_PASS in .env');
    return false;
  }
}
