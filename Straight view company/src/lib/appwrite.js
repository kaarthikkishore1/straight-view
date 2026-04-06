// ============================================
// APPWRITE CONFIGURATION
// ============================================
import { Client, Account, Databases, Storage, Teams } from 'appwrite';

const client = new Client();

client
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://sgp.cloud.appwrite.io/v1')
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID || '69d22424003e76cb810f');

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const teams = new Teams(client);

// Database & Collection IDs
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID || 'straightview_db';

export const COLLECTIONS = {
  USERS: import.meta.env.VITE_APPWRITE_COLLECTION_USERS || 'users',
  JOBS: import.meta.env.VITE_APPWRITE_COLLECTION_JOBS || 'jobs',
  APPLICATIONS: import.meta.env.VITE_APPWRITE_COLLECTION_APPLICATIONS || 'applications',
  MESSAGES: import.meta.env.VITE_APPWRITE_COLLECTION_MESSAGES || 'messages',
  CONTACTS: import.meta.env.VITE_APPWRITE_COLLECTION_CONTACTS || 'contacts',
};

// Storage Bucket ID
export const BUCKET_ID = import.meta.env.VITE_APPWRITE_BUCKET_ID || 'files';

// Admin team members emails
export const ADMIN_EMAILS = [
  'kaarthikkishore@gmail.com',
  'fayaz@gmail.com',
  'mathivathani@gmail.com',
  'poojaa@gmail.com',
  'bala@gmail.com',
  'harish@gmail.com',
  'ruba@gmail.com',
  'mithun@gmail.com',
  'mithra@gmail.com',
  'hemanth@gmail.com',
];

// Map admin emails → exact team member names (must match siteData.js teamMembers)
export const ADMIN_EMAIL_TO_MEMBER = {
  'kaarthikkishore@gmail.com': 'Kaarthik Kishore',
  'fayaz@gmail.com': 'Fayaz',
  'mathivathani@gmail.com': 'Mathivathani',
  'poojaa@gmail.com': 'Poojaa',
  'bala@gmail.com': 'Bala',
  'harish@gmail.com': 'Harish',
  'ruba@gmail.com': 'Ruba Sowndhriya',
  'mithun@gmail.com': 'Mithun',
  'mithra@gmail.com': 'Mithra',
  'hemanth@gmail.com': 'Hemanth Kumar',
};

export default client;
