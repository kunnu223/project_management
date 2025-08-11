import { useState } from "react";
import apiRequest from "@/utils/api";

export default function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest("POST", "/auth/login", credentials);

      // Store token + user info in localStorage
      if (response?.token) {
        localStorage.setItem("token", response.token);
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: response._id,
            name: response.name,
            email: response.email,
            role: response.role,
          })
        );
      }

      return response;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest("POST", "/auth/register", userData);

      // Store token + user info in localStorage
      if (response?.token) {
        localStorage.setItem("token", response.token);
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: response._id,
            name: response.name,
            email: response.email,
            role: response.role,
          })
        );
      }

      return response;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      handleLogout();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");

      document.cookie = "token=; path=/; max-age=0; SameSite=Lax";

      window.location.href = "/login";
    } catch (err) {
      console.error("Error during logout:", err);
    }
  };

  return { login, register, loading, error, logout };
}
