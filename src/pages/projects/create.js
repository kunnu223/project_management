import React from "react";
import jwt from "jsonwebtoken";
import CreateProject from "@/component/projects/CreateProject";

const Create = () => {
  return <CreateProject />;
};

export default Create;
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
