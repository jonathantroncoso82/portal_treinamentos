import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole') || 'USER';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const isAdmin = userRole === 'ADMIN';

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-800 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-gray-700">
          <h1 className={`font-bold text-xl ${!sidebarOpen && 'text-center'}`}>
            {sidebarOpen ? 'Nava Flow' : 'NF'}
          </h1>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
          >
            <span className="text-xl">📊</span>
            {sidebarOpen && <span>Dashboard</span>}
          </Link>

          <Link
            to="/courses"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
          >
            <span className="text-xl">📚</span>
            {sidebarOpen && <span>Courses</span>}
          </Link>

          <Link
            to="/categories"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
          >
            <span className="text-xl">📂</span>
            {sidebarOpen && <span>Categories</span>}
          </Link>

          <Link
            to="/materials"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
          >
            <span className="text-xl">📄</span>
            {sidebarOpen && <span>Materials</span>}
          </Link>

          <Link
            to="/progress"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
          >
            <span className="text-xl">✅</span>
            {sidebarOpen && <span>Progress</span>}
          </Link>

          {isAdmin && (
            <>
              <div className="border-t border-gray-700 my-4"></div>
              <div className={`text-xs font-semibold text-gray-400 px-3 py-2 ${!sidebarOpen && 'text-center'}`}>
                {sidebarOpen ? 'ADMIN' : 'A'}
              </div>
              <Link
                to="/admin/dashboard"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
              >
                <span className="text-xl">⚙️</span>
                {sidebarOpen && <span>Admin Dashboard</span>}
              </Link>

              <Link
                to="/reports"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
              >
                <span className="text-xl">📈</span>
                {sidebarOpen && <span>Reports</span>}
              </Link>

              <Link
                to="/audit"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition"
              >
                <span className="text-xl">🔍</span>
                {sidebarOpen && <span>Audit Logs</span>}
              </Link>
            </>
          )}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition text-red-400"
          >
            <span className="text-xl">🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white shadow-md p-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-600 hover:text-gray-800 text-2xl"
          >
            ☰
          </button>
          <div className="text-gray-600 font-semibold">
            Welcome, {userRole}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
