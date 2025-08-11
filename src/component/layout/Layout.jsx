import useAuth from "@/hook/useAuth";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({
  children,
  role = "user",
  username = "Guest",
}) {

  const { logout } = useAuth();
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar role={role} />

      <div className="flex flex-col flex-1">
        <Topbar username={username} onLogout={logout} />

        <main className="p-6 overflow-y-auto flex-1">{children}</main>
      </div>
    </div>
  );
}
