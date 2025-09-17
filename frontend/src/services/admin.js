// src/services/admin.js

// Search CVs based on job description
export const searchCVs = async (jobDescription) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/admin/search`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ job_description: jobDescription }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Search failed");
  }

  return await response.json();
};

// Trigger manual CV preprocessing
export const triggerProcessing = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/admin/process`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Processing failed");
  }

  return await response.json();
};

// Schedule automatic CV preprocessing
export const scheduleProcessing = async (scheduleType, hour, minute) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/admin/schedule`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: scheduleType,
      hour: parseInt(hour),
      minute: parseInt(minute),
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Scheduling failed");
  }

  return await response.json();
};

// Get a specific CV with details (for admin view)
export const getCVDetails = async (cvId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/admin/cv/${cvId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to fetch CV details");
  }

  return await response.json();
};

// Get employee recommendations for a job
export const getEmployeeRecommendations = async (jobId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/admin/employee-recommendations`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ jobId }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to get recommendations");
  }

  return await response.json();
};

// Get all jobs
export const getAllJobs = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/jobs`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to fetch jobs");
  }

  return await response.json();
};
