// src/services/user.js

// Get the current user's profile
export const getProfile = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`/api/v1/user/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to fetch profile");
  }

  return await response.json();
};

// Update the current user's profile
export const updateProfile = async (profileData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/user/profile`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profileData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to update profile");
  }

  return await response.json();
};

// Upload a profile picture
export const uploadProfilePicture = async (file) => {
  const token = localStorage.getItem("token");
  const formData = new FormData();
  formData.append("profile_pic", file);

  const response = await fetch(`/api/v1/user/profile/picture`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to upload profile picture");
  }

  return await response.json();
};

// Change password
export const changePassword = async (currentPassword, newPassword) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api/v1/user/password`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      current_password: currentPassword,
      new_password: newPassword,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to change password");
  }

  return await response.json();
};
