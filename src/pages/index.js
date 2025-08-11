import jwt from "jsonwebtoken";

export default function HomePage({ role, username }) {
  return (
    <div className="flex items-center justify-center h-full">
      <h1 className="text-3xl font-bold">
        Welcome {username} 🎉 (Role: {role})
      </h1>
    </div>
  );
}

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
