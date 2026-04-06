import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jobsService } from '../lib/db';
import { sampleJobs } from '../data/siteData';

const JobsContext = createContext();

export function useJobs() {
  return useContext(JobsContext);
}

export function JobsProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load jobs from Appwrite on mount
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const dbJobs = await jobsService.list();
      if (dbJobs.length > 0) {
        // Map Appwrite documents to our format
        const mapped = dbJobs.map(doc => ({
          id: doc.$id,
          title: doc.title,
          company: doc.company || 'Straight View',
          budget: doc.budget,
          type: doc.type,
          skills: Array.isArray(doc.skills) ? doc.skills : (doc.skills || '').split(',').map(s => s.trim()),
          description: doc.description,
          postedBy: doc.postedBy,
          status: doc.status || 'active',
          postedAgo: getTimeAgo(doc.$createdAt),
          proposals: doc.proposals || 0,
          createdAt: doc.$createdAt,
        }));
        setJobs(mapped);
      } else {
        // Fallback to sample data if no jobs in DB
        setJobs(sampleJobs);
      }
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setJobs(sampleJobs);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const addJob = async (jobData) => {
    try {
      const skillsArray = typeof jobData.skills === 'string'
        ? jobData.skills.split(',').map(s => s.trim()).filter(Boolean)
        : jobData.skills;

      const doc = await jobsService.create({
        title: jobData.title,
        company: jobData.company || 'Straight View',
        budget: jobData.type === 'hourly' ? `$${jobData.budget}/hr` : `$${jobData.budget}`,
        type: jobData.type === 'hourly' ? 'Hourly' : 'Fixed Price',
        skills: skillsArray,
        description: jobData.description,
        postedBy: jobData.postedBy || 'admin',
        status: 'active',
      });

      const newJob = {
        id: doc.$id,
        title: doc.title,
        company: doc.company,
        budget: doc.budget,
        type: doc.type,
        skills: doc.skills,
        description: doc.description,
        postedBy: doc.postedBy,
        status: doc.status,
        postedAgo: 'Just now',
        proposals: 0,
        createdAt: doc.$createdAt,
      };

      setJobs(prev => [newJob, ...prev]);
      return newJob;
    } catch (err) {
      console.error('Failed to add job:', err);
      // Fallback to local state if DB fails
      const newJob = {
        id: Date.now(),
        title: jobData.title,
        company: 'Straight View',
        budget: jobData.type === 'hourly' ? `$${jobData.budget}/hr` : `$${jobData.budget}`,
        type: jobData.type === 'hourly' ? 'Hourly' : 'Fixed Price',
        skills: typeof jobData.skills === 'string'
          ? jobData.skills.split(',').map(s => s.trim()).filter(Boolean)
          : jobData.skills,
        description: jobData.description,
        postedAgo: 'Just now',
        proposals: 0,
      };
      setJobs(prev => [newJob, ...prev]);
      return newJob;
    }
  };

  const updateJob = async (id, data) => {
    try {
      await jobsService.update(id, data);
      setJobs(prev => prev.map(j => j.id === id ? { ...j, ...data } : j));
    } catch (err) {
      console.error('Failed to update job:', err);
      throw err;
    }
  };

  const deleteJob = async (id) => {
    try {
      await jobsService.remove(id);
    } catch (err) {
      console.warn('Failed to delete from DB:', err);
    }
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  return (
    <JobsContext.Provider value={{ jobs, loading, addJob, updateJob, deleteJob, refreshJobs: fetchJobs }}>
      {children}
    </JobsContext.Provider>
  );
}

// Helper: convert ISO timestamp to "X ago"
function getTimeAgo(dateStr) {
  if (!dateStr) return 'Recently';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`;
  return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''} ago`;
}
