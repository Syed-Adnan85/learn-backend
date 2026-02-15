import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/posts"
          className="text-2xl font-bold text-blue-600"
        >
          Learning Backend
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 text-gray-700 font-medium">
          <Link
            to="/posts"
            className="hover:text-blue-600 transition"
          >
            Posts
          </Link>

          <Link
            to="/users"
            className="hover:text-blue-600 transition"
          >
            Profile
          </Link>

          <Link
            to="/login"
            className="hover:text-blue-600 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="hover:text-blue-600 transition"
          >
            Signup
          </Link>

          <Link
            to="/create-post"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Create Post
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
