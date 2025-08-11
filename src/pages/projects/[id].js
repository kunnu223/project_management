import React from "react";
import jwt from "jsonwebtoken";
import EditProject from "@/component/projects/EditProject";

const Edit = () => {
  return <EditProject />;
};

export default Edit;
export async function getServerSideProps({ req }) {
  const token = req.cookies?.token || null;

  if (!token) {
    return {
      redirect: { destination: "/login", permanent: false },
    };
  }

  const decoded = jwt.decode(token) || {};
  return {
    props: {
      role: decoded.role || "user",
      username: decoded.name || "Guest",
    },
  };
}
