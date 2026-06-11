import { useState } from "react";
import { Link } from "react-router-dom";

export default function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full border-b border-gray-200 bg-white px-6 py-3">
      <div className="flex items-center justify-between">
        <Link to="/">
          <img src="/logo.png" alt="StudySync logo" className="h-10 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-6">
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
          <Link
            to="/login"
            className="border border-gray-300 rounded-full px-4 py-1.5 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="bg-ss-purple text-white rounded-full px-4 py-1.5 text-sm hover:bg-purple-600 transition-colors duration-200"
          >
            Sign Up
          </Link>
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

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 mt-3 pb-3">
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
          <Link
            to="/login"
            className="text-gray-700 hover:text-gray-900 text-sm transition-colors duration-200"
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="bg-ss-purple text-white rounded-full px-4 py-1.5 text-sm text-center hover:bg-purple-600 transition-colors duration-200"
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
}
