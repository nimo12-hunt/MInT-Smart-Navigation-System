import React, { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  FiHome,
  FiGrid,
  FiStar,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiTrendingUp,
  FiBell,
  FiSearch,
} from "react-icons/fi";
// FIXED: Removed the broken LanguageContext import

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications] = useState(3);
  const navigate = useNavigate();
  const location = useLocation();

  // FIXED: Removed useLanguage() hook and set a default 'en' variable
  // so the rest of your code below doesn't crash
  const language = "en";

  const handleLogout = () => {
    localStorage.removeItem("adminAuthenticated");
    navigate("/admin");
  };

  const menuItems = [
    {
      path: "/admin/dashboard",
      icon: FiHome,
      label: "Dashboard",
      color: "from-emerald-400 to-cyan-400",
    },
    {
      path: "/admin/departments",
      icon: FiGrid,
      label: "Departments",
      color: "from-blue-400 to-indigo-400",
    },
    {
      path: "/admin/feedback",
      icon: FiStar,
      label: "Feedback",
      color: "from-amber-400 to-orange-400",
    },
    {
      path: "/admin/users",
      icon: FiUsers,
      label: "Users",
      color: "from-purple-400 to-pink-400",
    },
    {
      path: "/admin/settings",
      icon: FiSettings,
      label: "Settings",
      color: "from-slate-400 to-gray-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex">
      {/* Premium Sidebar */}
      <div
        className={`
          fixed md:static inset-y-0 left-0 transform 
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 transition-all duration-300 ease-in-out
          z-30 w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
          text-white flex flex-col shadow-2xl
        `}
      >
        {/* Logo Area with Premium Gradient */}
        <div className="p-8 bg-gradient-to-r from-emerald-500 to-teal-500">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              ⚡
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                MINT<span className="text-emerald-300">Admin</span>
              </h1>
              <p className="text-xs text-emerald-100 opacity-90 mt-0.5">
                Ministry of Innovation
              </p>
            </div>
          </div>

          {/* Language Indicator */}
          <div className="mt-4 flex gap-1 text-xs">
            <span
              className={`px-2 py-1 rounded ${language === "en" ? "bg-white/30" : "bg-white/10"}`}
            >
              EN
            </span>
            <span
              className={`px-2 py-1 rounded ${language === "am" ? "bg-white/30" : "bg-white/10"}`}
            >
              አማ
            </span>
            <span
              className={`px-2 py-1 rounded ${language === "om" ? "bg-white/30" : "bg-white/10"}`}
            >
              OM
            </span>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="mx-6 mt-6 p-4 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xl font-bold shadow-lg">
              A
            </div>
            <div>
              <p className="font-semibold">Administrator</p>
              <p className="text-xs text-gray-400">admin@mint.gov.et</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 mt-8 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-105`
                      : "text-gray-300 hover:bg-white/10 hover:text-white hover:scale-105"
                  }
                `}
              >
                <Icon className="text-xl" />
                <span className="font-medium">{item.label}</span>
                {item.label === "Feedback" && notifications > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                    {notifications}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Premium Footer */}
        <div className="p-6 mt-auto">
          <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl p-4">
            <p className="text-xs text-gray-400 mb-2">System Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-emerald-300">
                All systems operational
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-4 w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-200 group"
          >
            <FiLogOut className="text-xl group-hover:rotate-180 transition-transform duration-300" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Mobile Header with Notifications */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-b border-gray-200 z-20">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl shadow-lg"
          >
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <div className="flex items-center gap-3">
            <div className="relative">
              <FiBell className="text-2xl text-gray-600" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                  {notifications}
                </span>
              )}
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area with Premium Header */}
      <div className="flex-1 overflow-auto">
        <div className="hidden md:block bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-10">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                {menuItems.find((item) => item.path === location.pathname)
                  ?.label || "Dashboard"}
              </h2>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-sm font-medium">
                Live
              </span>
            </div>

            <div className="flex items-center gap-6">
              {/* Search Bar */}
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Quick search..."
                  className="pl-10 pr-4 py-2 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64"
                />
              </div>

              {/* Notifications */}
              <div className="relative">
                <FiBell className="text-2xl text-gray-600 cursor-pointer hover:text-emerald-500 transition" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                    {notifications}
                  </span>
                )}
              </div>

              {/* Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <p className="font-semibold text-sm">Admin User</p>
                  <p className="text-xs text-gray-500">Super Admin</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 pt-20 md:pt-8">
          <Outlet />
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;
