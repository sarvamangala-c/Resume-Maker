import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaUser, FaSignOutAlt } from "react-icons/fa";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  const getDisplayName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    if (user?.firstName) {
      return user.firstName;
    }
    if (user?.lastName) {
      return user.lastName;
    }
    if (user?.username) {
      return user.username;
    }
    if (user?.email) {
      return user.email.split("@")[0];
    }
    return "User";
  };

  return (
    <div className="navbar shadow bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {isAuthenticated && (
              <li>
                <Link to={"/app/generate-resume"}>Generate Resume</Link>
              </li>
            )}
          </ul>
        </div>
        <Link to={"/"} className="btn btn-ghost text-xl">
          AI Resume Maker
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {isAuthenticated && (
            <li>
              <Link to={"/app/generate-resume"}>Generate Resume</Link>
            </li>
          )}
        </ul>
      </div>
      <div className="navbar-end">
        {isAuthenticated ? (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle hover:bg-purple-100 hover:scale-105 hover:shadow-md transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <FaUser className="text-white text-sm" />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <div className="justify-between">
                  <span className="font-semibold">{getDisplayName()}</span>
                </div>
              </li>
              <li>
                <a>{user?.email}</a>
              </li>
              <li>
                <button onClick={logout} className="text-error hover:bg-red-100 hover:scale-105 hover:shadow-md transition-all duration-300">
                  <FaSignOutAlt />
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-ghost hover:bg-purple-100 hover:text-purple-700 hover:scale-105 hover:shadow-md transition-all duration-300">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary hover:bg-purple-700 hover:scale-105 hover:shadow-lg transition-all duration-300">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;