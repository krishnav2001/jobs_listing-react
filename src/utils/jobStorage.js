import initialJobsData from '../jobs.json';

const STORAGE_KEY = 'react_jobs_data';

export const getStoredJobs = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  const initialJobs = Array.isArray(initialJobsData)
    ? initialJobsData
    : initialJobsData.jobs || [];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialJobs));
  return initialJobs;
};

export const saveStoredJobs = (jobs) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
};
