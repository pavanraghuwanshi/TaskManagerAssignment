import { useState, useEffect, useRef } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import TaskManager from "./TaskManager";
import { FaTasks } from "react-icons/fa";

export default function Dashboard({setIsAuthenticated }) {
  const [username, setUsername] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef(null);

 const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUsername(decoded.name || decoded.email || "User");
      } catch {
        setUsername("User");
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };

    if (profileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileOpen]);

return (
  <>
    {/* Navbar */}
    <div className="bg-gray-800 shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      <FaTasks className="w-8 h-8 text-gray-100" />
      <h1 className="text-xl font-semibold text-gray-100">Task Manager</h1>
      <div className="relative" ref={profileRef}>
        <div
          onClick={() => setProfileOpen(!profileOpen)}
          className="w-9 h-9 bg-gray-700 text-gray-100 rounded-full flex items-center justify-center font-semibold uppercase cursor-pointer"
        >
          {username[0]}
        </div>

        {profileOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border">
            <div className="px-4 py-2 text-sm text-gray-700">{username}</div>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>

    <div className="p-6 flex justify-center items-center min-h-[80vh] bg-gray-200">
      <div className="w-full max-w-4xl bg-gray-100 shadow-xl rounded-2xl p-6">
        <TaskManager />
      </div>
    </div>
  </>
);

}
