import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiTrendingUp,
  FiStar,
  FiMessageSquare,
  FiFileText,
  FiLogOut,
  FiMenu,
  FiX,
  FiBarChart2,
  FiAward,
  FiInbox,
  FiSettings,
  FiBell,
  FiUser,
} from "react-icons/fi";

const AnalyticsLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminAuthenticated");
    navigate("/admin");
  };

  const menuItems = [
    {
      path: "/feedback-analytics",
      icon: FiHome,
      label: "Overview",
      color: "from-emerald-400 to-teal-400",
      description: "Dashboard summary",
    },
    {
      path: "/feedback-analytics/rankings",
      icon: FiAward,
      label: "Department Rankings",
      color: "from-blue-400 to-indigo-400",
      description: "Performance leaderboard",
    },
    {
      path: "/feedback-analytics/inbox",
      icon: FiInbox,
      label: "Feedback Inbox",
      color: "from-amber-400 to-orange-400",
      description: "Manage feedback",
      badge: 12, // Example: pending count
    },
    {
      path: "/feedback-analytics/reports",
      icon: FiFileText,
      label: "Report Generator",
      color: "from-purple-400 to-pink-400",
      description: "Create & send reports",
    },
    {
      path: "/feedback-analytics/insights",
      icon: FiBarChart2,
      label: "Deep Insights",
      color: "from-rose-400 to-red-400",
      description: "Advanced analytics",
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
          z-30 w-80 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
          text-white flex flex-col shadow-2xl
        `}
      >
        {/* Premium Header with Ethiopian Flag */}
        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-1 flex">
            <div className="flex-1 bg-[#078930]"></div>
            <div className="flex-1 bg-[#FCDD09]"></div>
            <div className="flex-1 bg-[#DA121A]"></div>
          </div>

          <div className="p-8 bg-gradient-to-r from-emerald-600 to-teal-600">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                📊
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  MINT<span className="text-emerald-300">Analytics</span>
                </h1>
                <p className="text-xs text-emerald-100 opacity-90 mt-0.5">
                  Feedback Analysis Department
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Analyst Profile Card */}
        <div className="mx-6 mt-6 p-5 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xl font-bold shadow-lg">
              FA
            </div>
            <div>
              <p className="font-semibold text-lg">Feedback Analyst</p>
              <p className="text-xs text-gray-400">analyst@mint.gov.et</p>
              <span className="inline-block mt-2 px-2 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full">
                🎯 Senior Analyst
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 mt-8 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-105`
                      : "text-gray-300 hover:bg-white/10 hover:text-white hover:scale-105"
                  }
                `}
              >
                <Icon className="text-xl" />
                <div className="flex-1">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-70">{item.description}</div>
                </div>
                {item.badge && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Premium Footer */}
        <div className="p-6 mt-auto">
          <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-400">System Health</p>
              <span className="text-xs text-emerald-400">● Online</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5">
              <div className="w-3/4 bg-emerald-400 h-1.5 rounded-full"></div>
            </div>
            <p className="text-xs text-gray-400 mt-2">Last sync: 2 min ago</p>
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

      {/* Mobile Header */}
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
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                3
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
              FA
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        <div className="hidden md:block bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-10">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Feedback Analytics
              </h2>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-sm font-medium">
                Live
              </span>
            </div>

            <div className="flex items-center gap-6">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search departments..."
                  className="pl-4 pr-4 py-2 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64"
                />
              </div>

              {/* Notifications */}
              <div className="relative">
                <FiBell className="text-2xl text-gray-600 cursor-pointer hover:text-emerald-500 transition" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                  3
                </span>
              </div>

              {/* Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
                  FA
                </div>
                <div>
                  <p className="font-semibold text-sm">Analyst Team</p>
                  <p className="text-xs text-gray-500">Feedback Dept</p>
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

export default AnalyticsLayout;
