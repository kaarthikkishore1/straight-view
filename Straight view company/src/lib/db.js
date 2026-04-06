// ============================================
// APPWRITE DATABASE SERVICE
// ============================================
import { ID, Query } from 'appwrite';
import { databases, DATABASE_ID, COLLECTIONS, account } from './appwrite';

// ── USERS ──
export const usersService = {
  // List all users (admin only)
  async list() {
    try {
      const res = await databases.listDocuments(DATABASE_ID, COLLECTIONS.USERS, [
        Query.orderDesc('$createdAt'),
        Query.limit(100),
      ]);
      return res.documents;
    } catch (err) {
      console.error('Failed to fetch users:', err);
      return [];
    }
  },

  // Get a single user profile
  async get(userId) {
    try {
      return await databases.getDocument(DATABASE_ID, COLLECTIONS.USERS, userId);
    } catch (err) {
      console.error('Failed to fetch user:', err);
      return null;
    }
  },

  // Create/update user profile on signup/login
  async upsert(userId, data) {
    try {
      // Try to get existing
      await databases.getDocument(DATABASE_ID, COLLECTIONS.USERS, userId);
      // Update existing
      return await databases.updateDocument(DATABASE_ID, COLLECTIONS.USERS, userId, {
        name: data.name,
        email: data.email,
        role: data.role || 'user',
        lastLogin: new Date().toISOString(),
      });
    } catch {
      // Create new
      try {
        return await databases.createDocument(DATABASE_ID, COLLECTIONS.USERS, userId, {
          name: data.name,
          email: data.email,
          role: data.role || 'user',
          lastLogin: new Date().toISOString(),
        });
      } catch (createErr) {
        console.error('Failed to create user profile:', createErr);
      }
    }
  },

  // Delete a user (admin only)
  async remove(userId) {
    try {
      await databases.deleteDocument(DATABASE_ID, COLLECTIONS.USERS, userId);
    } catch (err) {
      console.error('Failed to delete user:', err);
      throw err;
    }
  },

  // Update user
  async update(userId, data) {
    try {
      return await databases.updateDocument(DATABASE_ID, COLLECTIONS.USERS, userId, data);
    } catch (err) {
      console.error('Failed to update user:', err);
      throw err;
    }
  },
};

// ── JOBS ──
export const jobsService = {
  // List all jobs
  async list() {
    try {
      const res = await databases.listDocuments(DATABASE_ID, COLLECTIONS.JOBS, [
        Query.orderDesc('$createdAt'),
        Query.limit(50),
      ]);
      return res.documents;
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
      return [];
    }
  },

  // Create a job post
  async create(data) {
    try {
      return await databases.createDocument(DATABASE_ID, COLLECTIONS.JOBS, ID.unique(), {
        title: data.title,
        company: data.company || 'Straight View',
        budget: data.budget,
        type: data.type,
        skills: data.skills,
        description: data.description,
        postedBy: data.postedBy || 'admin',
        status: data.status || 'active',
      });
    } catch (err) {
      console.error('Failed to create job:', err);
      throw err;
    }
  },

  // Update a job
  async update(id, data) {
    try {
      return await databases.updateDocument(DATABASE_ID, COLLECTIONS.JOBS, id, data);
    } catch (err) {
      console.error('Failed to update job:', err);
      throw err;
    }
  },

  // Delete a job
  async remove(id) {
    try {
      await databases.deleteDocument(DATABASE_ID, COLLECTIONS.JOBS, id);
    } catch (err) {
      console.error('Failed to delete job:', err);
      throw err;
    }
  },
};

// ── APPLICATIONS ──
export const applicationsService = {
  async list(jobId) {
    try {
      const queries = [Query.orderDesc('$createdAt'), Query.limit(100)];
      if (jobId) queries.push(Query.equal('jobId', jobId));
      const res = await databases.listDocuments(DATABASE_ID, COLLECTIONS.APPLICATIONS, queries);
      return res.documents;
    } catch (err) {
      console.error('Failed to fetch applications:', err);
      return [];
    }
  },

  async create(data) {
    try {
      return await databases.createDocument(DATABASE_ID, COLLECTIONS.APPLICATIONS, ID.unique(), {
        jobId: data.jobId,
        jobTitle: data.jobTitle,
        name: data.name,
        email: data.email,
        phone: data.phone,
        coverLetter: data.coverLetter,
        appliedBy: data.appliedBy,
        status: 'pending',
      });
    } catch (err) {
      console.error('Failed to create application:', err);
      throw err;
    }
  },

  // Update application status (approve/reject)
  async updateStatus(id, status) {
    try {
      return await databases.updateDocument(DATABASE_ID, COLLECTIONS.APPLICATIONS, id, {
        status: status,
      });
    } catch (err) {
      console.error('Failed to update application:', err);
      throw err;
    }
  },

  async remove(id) {
    try {
      await databases.deleteDocument(DATABASE_ID, COLLECTIONS.APPLICATIONS, id);
    } catch (err) {
      console.error('Failed to delete application:', err);
      throw err;
    }
  },
};

// ── CONTACTS (from contact form) ──
export const contactsService = {
  async create(data) {
    try {
      return await databases.createDocument(DATABASE_ID, COLLECTIONS.CONTACTS, ID.unique(), {
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
        status: 'unread',
      });
    } catch (err) {
      console.error('Failed to save contact:', err);
      throw err;
    }
  },

  async list() {
    try {
      const res = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CONTACTS, [
        Query.orderDesc('$createdAt'),
        Query.limit(50),
      ]);
      return res.documents;
    } catch (err) {
      console.error('Failed to fetch contacts:', err);
      return [];
    }
  },

  // Mark as read
  async markRead(id) {
    try {
      return await databases.updateDocument(DATABASE_ID, COLLECTIONS.CONTACTS, id, {
        status: 'read',
      });
    } catch (err) {
      console.error('Failed to mark contact as read:', err);
      throw err;
    }
  },

  async remove(id) {
    try {
      await databases.deleteDocument(DATABASE_ID, COLLECTIONS.CONTACTS, id);
    } catch (err) {
      console.error('Failed to delete contact:', err);
      throw err;
    }
  },
};
