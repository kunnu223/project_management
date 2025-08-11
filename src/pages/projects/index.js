import ProjectList from "@/component/projects/ProjectList";
import React from "react";
import jwt from "jsonwebtoken";

const List = () => {
  return <ProjectList />;
};

export default List;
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
