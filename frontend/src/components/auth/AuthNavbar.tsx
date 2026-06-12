import { useState, useEffect } from "react";
import { User, LogOut, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function AuthNavbar() {
  const [open, setOpen] = useState(false);
  const [initials, setInitials] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        const first = data.first_name?.[0] ?? "";
        const last = data.last_name?.[0] ?? "";
        setInitials((first + last).toUpperCase());
      })
      .catch(() => setInitials(""));
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  return (
    <nav className="w-full border-b border-gray-200 bg-white px-6 py-3">
      <div className="flex items-center justify-between">
        <Link to="/">
          <img src="/logo.png" alt="StudySync logo" className="h-10 w-auto" />
        </Link>

        <div className="flex items-center gap-6 text-sm text-gray-700">
          <Link to="/dashboard" className="hover:text-gray-900">Dashboard</Link>
          <Link to="/sessions" className="hover:text-gray-900">Browse Sessions</Link>
          <Link to="/about" className="hover:text-gray-900">About</Link>

          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1 text-gray-700"
            >
              <span className="flex items-center justify-center bg-purple-500 text-white rounded-full w-8 h-8 font-semibold text-sm">
                {initials ? initials : <User size={16} />}
              </span>
              <ChevronDown size={16} className="text-gray-600" />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow-lg z-10">
                <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-gray-700">
                  <User size={16} /> Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 w-full text-left text-red-500"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}