// src/services/job.js

// Fetch all jobs
export const fetchJobs = async () => {
  const response = await fetch(`/api/v1/jobs`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to fetch jobs");
  }

  const data = await response.json();
  return data.jobs;
};

// Fetch a single job by ID
export const fetchJobById = async (jobId) => {
  const response = await fetch(`/api/v1/jobs/${jobId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to fetch job details");
  }

  const data = await response.json();
  return data.job;
};

// Create a new job (admin only)
export const createJob = async (jobData) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await fetch(`/api/v1/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(jobData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to create job");
  }

  return await response.json();
};

// Update an existing job (admin only)
export const updateJob = async (jobId, jobData) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await fetch(`/api/v1/jobs/${jobId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(jobData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to update job");
  }

  return await response.json();
};

// Delete a job (admin only)
export const deleteJob = async (jobId) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await fetch(`/api/v1/jobs/${jobId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to delete job");
  }

  return await response.json();
};
