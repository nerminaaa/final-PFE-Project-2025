// src/services/auth.js

// Register a new user
export const register = async (name, email, password, role) => {
  const response = await fetch(`/api/v1/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password, role }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Registration failed");
  }

  const data = await response.json();
  // Save token to localStorage
  localStorage.setItem("token", data.token);
  return data;
};

// Log in an existing user
export const login = async (email, password) => {
  const response = await fetch(`/api/v1/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Login failed");
  }

  const data = await response.json();
  // Save token to localStorage
  localStorage.setItem("token", data.token);
  return data;
};

// Check if token is valid and get the expiration time
export const validateToken = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("No token found");
  }

  try {
    // This endpoint should validate the token and return its expiration time
    const response = await fetch(`/api/v1/auth/validate`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Invalid token");
    }

    return await response.json();
  } catch (error) {
    // Clean up invalid token
    localStorage.removeItem("token");
    throw error;
  }
};
