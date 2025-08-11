import { useState, useEffect } from "react";

export default function ProjectForm({
  initialData = { name: "", budget: "", startDate: "", endDate: "" },
  onSubmit,
  loading,
  error,
  mode = "create",
}) {
  const [formData, setFormData] = useState(initialData);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(formData);
      setMessage(
        mode === "edit"
          ? "Project updated successfully!"
          : "Project created successfully!"
      );
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to create project");
      console.log("✌️error --->", error);
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-lg">
        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-white">
          {mode === "edit" ? "Edit Project" : "Create New Project"}
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-lg">
        {message && (
          <p
            className={`mb-4 text-center ${
              message.toLowerCase().includes("fail")
                ? "text-red-400"
                : "text-green-400"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-100"
            >
              Project Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white placeholder-gray-500 outline outline-1 outline-white/10 focus:outline-2 focus:outline-indigo-500 sm:text-sm"
              placeholder="Enter project name"
            />
          </div>

          {/* Budget */}
          <div>
            <label
              htmlFor="budget"
              className="block text-sm font-medium text-gray-100"
            >
              Budget
            </label>
            <input
              id="budget"
              name="budget"
              type="number"
              value={formData.budget}
              onChange={handleChange}
              required
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white placeholder-gray-500 outline outline-1 outline-white/10 focus:outline-2 focus:outline-indigo-500 sm:text-sm"
              placeholder="Enter budget amount"
            />
          </div>

          {/* Start Date */}
          <div>
            <label
              htmlFor="startDate"
              className="block text-sm font-medium text-gray-100"
            >
              Start Date
            </label>
            <input
              id="startDate"
              name="startDate"
              type="date"
              value={formData.startDate?.slice(0, 10)}
              onChange={handleChange}
              required
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white placeholder-gray-500 outline outline-1 outline-white/10 focus:outline-2 focus:outline-indigo-500 sm:text-sm"
            />
          </div>

          {/* End Date */}
          <div>
            <label
              htmlFor="endDate"
              className="block text-sm font-medium text-gray-100"
            >
              End Date
            </label>
            <input
              id="endDate"
              name="endDate"
              type="date"
              value={formData.endDate?.slice(0, 10)}
              onChange={handleChange}
              required
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white placeholder-gray-500 outline outline-1 outline-white/10 focus:outline-2 focus:outline-indigo-500 sm:text-sm"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`flex w-full justify-center rounded-md px-3 py-1.5 text-sm font-semibold text-white ${
              loading
                ? "bg-indigo-300 cursor-not-allowed"
                : "bg-indigo-500 hover:bg-indigo-400"
            }`}
          >
            {loading
              ? mode === "edit"
                ? "Updating..."
                : "Creating..."
              : mode === "edit"
              ? "Update Project"
              : "Create Project"}
          </button>
        </form>
      </div>
    </div>
  );
}
