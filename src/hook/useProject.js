import { useState } from "react";
import apiRequest from "@/utils/api";

export default function useProject() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createProject = async (projectData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest("POST", "/project", projectData);
      return res;
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // READ
  const getProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      return await apiRequest("GET", "/project");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch projects");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // UPDATE
  const updateProject = async (id, updatedData) => {
    setLoading(true);
    setError(null);
    try {
      return await apiRequest("PUT", `/project/${id}`, updatedData);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update project");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // DELETE
  const deleteProject = async (id) => {
    setLoading(true);
    setError(null);
    try {
      return await apiRequest("DELETE", `/project/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete project");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createProject, getProjects, updateProject, deleteProject, loading, error };
}
