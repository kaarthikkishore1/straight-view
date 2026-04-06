import initSqlJs from 'sql.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'straightview.db');

let db = null;

/**
 * Initialize the SQLite database (must be called before any DB operations)
 */
export async function initDatabase() {
  const SQL = await initSqlJs();

  // Load existing database file if it exists
  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  // Create tables
  db.run(`
    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      job_id TEXT,
      job_title TEXT,
      company TEXT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      cover_letter TEXT NOT NULL,
      experience TEXT,
      relevant_skills TEXT,
      resume_path TEXT,
      resume_original_name TEXT,
      extra_files TEXT,
      status TEXT DEFAULT 'submitted',
      applied_at TEXT,
      email_sent_to_company INTEGER DEFAULT 0,
      email_sent_to_applicant INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS uploaded_files (
      id TEXT PRIMARY KEY,
      application_id TEXT,
      original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      file_size INTEGER,
      mime_type TEXT,
      uploaded_at TEXT,
      FOREIGN KEY (application_id) REFERENCES applications(id)
    )
  `);

  saveDatabase();
  console.log('✅ Database initialized at', dbPath);
  return db;
}

/**
 * Persist database to disk
 */
function saveDatabase() {
  if (!db) return;
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(dbPath, buffer);
}

/**
 * Insert a new application
 */
export function insertApplication(app) {
  db.run(
    `INSERT INTO applications (id, job_id, job_title, company, full_name, email, phone, cover_letter, experience, relevant_skills, resume_path, resume_original_name, extra_files, status, applied_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [app.id, app.job_id, app.job_title, app.company, app.full_name, app.email, app.phone, app.cover_letter, app.experience, app.relevant_skills, app.resume_path, app.resume_original_name, app.extra_files, app.status, app.applied_at]
  );
  saveDatabase();
}

/**
 * Insert an uploaded file record
 */
export function insertFile(file) {
  db.run(
    `INSERT INTO uploaded_files (id, application_id, original_name, stored_name, file_path, file_size, mime_type, uploaded_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
    [file.id, file.application_id, file.original_name, file.stored_name, file.file_path, file.file_size, file.mime_type]
  );
  saveDatabase();
}

/**
 * Update email send status for an application
 */
export function updateApplicationEmailStatus(id, companySent, applicantSent) {
  db.run(
    `UPDATE applications SET email_sent_to_company = ?, email_sent_to_applicant = ? WHERE id = ?`,
    [companySent ? 1 : 0, applicantSent ? 1 : 0, id]
  );
  saveDatabase();
}

/**
 * Get an application by ID
 */
export function getApplicationById(id) {
  const stmt = db.prepare(`SELECT * FROM applications WHERE id = ?`);
  stmt.bind([id]);
  if (stmt.step()) {
    const row = stmt.getAsObject();
    stmt.free();
    return row;
  }
  stmt.free();
  return null;
}

/**
 * Get files for a specific application
 */
export function getFilesByApplicationId(appId) {
  const results = [];
  const stmt = db.prepare(`SELECT * FROM uploaded_files WHERE application_id = ?`);
  stmt.bind([appId]);
  while (stmt.step()) {
    results.push(stmt.getAsObject());
  }
  stmt.free();
  return results;
}

/**
 * Get all applications
 */
export function getAllApplications() {
  const results = [];
  const stmt = db.prepare(`SELECT * FROM applications ORDER BY applied_at DESC`);
  while (stmt.step()) {
    results.push(stmt.getAsObject());
  }
  stmt.free();
  return results;
}

export default db;
