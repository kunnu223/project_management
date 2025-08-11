export default function Topbar({ username, onLogout }) {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Project Management System</h1>
      <div className="flex items-center gap-4">
        <span className="font-medium">{username}</span>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
