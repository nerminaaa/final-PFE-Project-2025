// src/services/cv.js

// Upload CV
export const uploadCV = async (file) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication required");
  }

  const formData = new FormData();
  formData.append("cvFile", file);

  const response = await fetch(`/api/v1/cv/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to upload CV");
  }

  return await response.json();
};

// Get user's CV
export const getUserCV = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await fetch(`/api/v1/cv/my-cv`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return null; // User has no CV
  }

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to fetch CV");
  }

  const data = await response.json();
  return data.cv;
};

// Delete CV
export const deleteCV = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await fetch(`/api/v1/cv/delete`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to delete CV");
  }

  return await response.json();
};

// Get job recommendations
export const getJobRecommendations = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await fetch(`/api/v1/cv/recommendations`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    throw new Error(
      "You need to upload a CV before getting job recommendations"
    );
  }

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to get job recommendations");
  }

  const data = await response.json();
  return data.recommendations;
};

// Get job recommendations using CV upload and FastAPI backend
export const getJobRecommendationsWithCVUpload = async (
  file,
  jobDescription
) => {
  const formData = new FormData();

  // Make sure we're passing the actual file object, not just a path
  if (typeof file === "string") {
    throw new Error(
      "Expected a File object, received a string path. Please provide the actual file."
    );
  }

  formData.append("cv_files", file);

  if (jobDescription) {
    formData.append("job_description", jobDescription);
  }

  try {
    const response = await fetch(`/api/recommendations/recommendations`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to get job recommendations");
    }

    const data = await response.json();

    // Since the response is an array and we're uploading a single file,
    // we use the first item (index 0) as mentioned in the requirements
    if (data && data.length > 0) {
      return data[0];
    } else {
      throw new Error("No recommendation data received");
    }
  } catch (error) {
    console.error("Error getting CV recommendations:", error);
    throw error;
  }
};
