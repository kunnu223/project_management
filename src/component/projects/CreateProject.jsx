// pages/projects/create.js
import { useRouter } from "next/navigation";
import useProject from "@/hook/useProject";
import ProjectForm from "./ProjectForm";

export default function CreateProject() {
  const router = useRouter();
  const { createProject, loading, error } = useProject();
  console.log("✌️loading --->", loading);

  const handleCreate = async (data) => {
    await createProject(data);
    router.push("/projects");
  };

  return (
    <ProjectForm
      initialData={{ name: "", budget: "", startDate: "", endDate: "" }}
      onSubmit={handleCreate}
      loading={loading}
      error={error}
      mode="create"
    />
  );
}
