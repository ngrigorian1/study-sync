import { useState } from "react";
import { User, LogOut, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { logout, type AuthUser } from "../../api/auth";
import { clearAuth, getToken } from "../../auth/storage";

type AuthNavbarProps = {
  user: AuthUser;
};

export default function AuthNavbar({ user }: AuthNavbarProps) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = (
    (user.first_name?.[0] ?? "") + (user.last_name?.[0] ?? "")
  ).toUpperCase();

  const handleLogout = async () => {
    const token = getToken();
    if (token) {
      try {
        await logout(token);
      } catch { // logout failed 
      }
    }
    clearAuth();
    window.location.href = "/login";
  };

  return (
    <nav className="relative z-50 w-full border-b border-gray-200 bg-white px-6 py-3">
      <div className="flex items-center justify-between">
        <Link to="/">
          <img src="/logo.png" alt="StudySync logo" className="h-10 w-auto" />
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-700">
            <Link to="/dashboard" className="hover:text-gray-900">Dashboard</Link>
            <Link to="/sessions" className="hover:text-gray-900">Browse Sessions</Link>
            <Link to="/about" className="hover:text-gray-900">About</Link>
          </div>

          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1 text-gray-700"
            >
              <span className="flex items-center justify-center bg-ss-purple text-white rounded-full w-8 h-8 font-semibold text-sm">
                {initials ? initials : <User size={16} />}
              </span>
              <ChevronDown size={16} className="text-gray-600" />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow-lg z-50">
                <Link to={`/profile/${user.id}`} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-gray-700">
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

          <button
            className="md:hidden text-gray-700 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
          {menuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 mt-3 pb-3">
          <Link
            to="/dashboard"
            className="text-gray-700 hover:text-gray-900 text-sm transition-colors duration-200"
          >
            Dashboard
          </Link>
          <Link
            to="/sessions"
            className="text-gray-700 hover:text-gray-900 text-sm transition-colors duration-200"
          >
            Browse Sessions
          </Link>
          <Link
            to="/about"
            className="text-gray-700 hover:text-gray-900 text-sm transition-colors duration-200"
          >
            About
          </Link>
        </div>
      )}
    </nav>
  );
}
