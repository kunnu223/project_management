// pages/projects/index.js
import { useEffect, useState } from "react";
import Link from "next/link";
import useProject from "@/hook/useProject";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const { getProjects, deleteProject } = useProject();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const data = await getProjects();
    setProjects(data.data); // backend sends { code, status, data }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this project?")) {
      await deleteProject(id);
      fetchProjects();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link
          href="/projects/create"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create Project
        </Link>
      </div>

      {/* Projects List */}
      {projects.length === 0 ? (
        <p className="text-gray-500">No projects found.</p>
      ) : (
        <div className="space-y-4">
          {projects.map((p) => (
            <div
              key={p._id}
              className="flex justify-between items-center border rounded p-4 shadow-sm hover:shadow-md transition"
            >
              {/* Project Details */}
              <div>
                <h2 className="font-semibold text-lg">{p.name}</h2>
                <p className="text-sm text-gray-600">
                  Budget: ₹{p.budget?.toLocaleString()}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Link
                  href={`/projects/${p._id}`}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(p._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
