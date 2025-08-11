// pages/projects/[id]/edit.js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import useProject from "@/hook/useProject";
import ProjectForm from "@/component/projects/ProjectForm";

export default function EditProject() {
  const router = useRouter();
  const { id } = router.query;
  const { updateProject, getProjects, loading, error } = useProject();
  const [initialData, setInitialData] = useState(null);

  useEffect(() => {
    if (id) {
      (async () => {
        const projects = await getProjects();
        const project = projects.data.find((p) => p._id === id);
        if (project) setInitialData(project);
      })();
    }
  }, [id]);

  const handleUpdate = async (data) => {
    await updateProject(id, data);
    router.push("/projects");
  };

  if (!initialData) return <p className="text-white">Loading...</p>;

  return (
    <ProjectForm
      initialData={initialData}
      onSubmit={handleUpdate}
      loading={loading}
      error={error}
      mode="edit"
    />
  );
}
