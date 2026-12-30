export const API_URL = 'http://localhost:3000';
export const JOB_STATUSES = ['applied', 'interview', 'offer', 'rejected'] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];
export type StatusFilter = JobStatus | 'all';
export interface Job {
  id: string;
  company: string;
  role: string;
  location: string;
  status: JobStatus;
  appliedOn: string; // ISO date, for example '2026-11-02'
  notes: string;
}
export type NewJob = Omit<Job, 'id'>;
