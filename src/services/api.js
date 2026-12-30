
const API_URL = "http://localhost:5000/api";

// Check Backend Connection
export const checkBackend = async () => {
  try {
    const response = await fetch(`${API_URL}/health`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Backend connection failed");
    }

    return data;

  } catch (error) {
    throw error;
  }
};

// Register User
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return data;

  } catch (error) {
    throw error;
  }
};

// Login User
export const loginUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;

  } catch (error) {
    throw error;
  }
};
