import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiDownload,
  FiMoreVertical,
  FiEye,
  FiStar,
  FiUsers,
  FiGrid,
  FiClock,
  FiThumbsUp,
  FiMessageCircle,
  FiAward,
} from "react-icons/fi";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";
import { departmentService } from "../../services/departmentService";
import { feedbackService } from "../../services/feedbackService";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
);

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalDepts: 0,
    totalFeedback: 0,
    avgRating: 0,
    pendingFeedback: 0,
    buildingA: { depts: 0, floors: 0, rating: 0 },
    buildingB: { depts: 0, floors: 0, rating: 0 },
  });

  // Chart data states
  const [departmentRatings, setDepartmentRatings] = useState({
    labels: [],
    datasets: [],
  });
  const [, setVisitorTrends] = useState({
    labels: [],
    datasets: [],
  });
  const [feedbackDistribution, setFeedbackDistribution] = useState({
    labels: [],
    datasets: [],
  });
  const [, setRecentFeedback] = useState([]);
  const [topDepartments, setTopDepartments] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  // ============= HELPER FUNCTIONS =============

  const formatTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    return `${Math.floor(hours / 24)} day ago`;
  };

  const getDepartmentRatings = async () => {
    try {
      const depts = await departmentService.getAll();
      return {
        labels: depts.slice(0, 6).map((d) => d.name.en),
        datasets: [
          {
            label: "Rating",
            data: depts.slice(0, 6).map((d) => d.rating || 4.5),
            backgroundColor: [
              "rgba(16, 185, 129, 0.8)",
              "rgba(245, 158, 11, 0.8)",
              "rgba(59, 130, 246, 0.8)",
              "rgba(139, 92, 246, 0.8)",
              "rgba(236, 72, 153, 0.8)",
              "rgba(6, 182, 212, 0.8)",
            ],
            borderRadius: 8,
          },
        ],
      };
    } catch (error) {
      console.error("Error loading department ratings:", error);
      return { labels: [], datasets: [] };
    }
  };

  async function getVisitorTrends() {
    return {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Visitors",
          data: [0, 0, 0, 0, 0, 0, 0],
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    };
  }

  const calculateFeedbackDistribution = (stats) => ({
    labels: ["5 Stars", "4 Stars", "3 Stars", "2 Stars", "1 Star"],
    datasets: [
      {
        data: [
          stats.fiveStar || 0,
          stats.fourStar || 0,
          stats.threeStar || 0,
          stats.twoStar || 0,
          stats.oneStar || 0,
        ],
        backgroundColor: [
          "#10b981",
          "#f59e0b",
          "#f97316",
          "#ef4444",
          "#6b7280",
        ],
        borderWidth: 0,
      },
    ],
  });

  const getTopDepartments = async () => {
    try {
      const feedback = await feedbackService.getAll();
      const deptMap = new Map();

      feedback.forEach((f) => {
        if (!deptMap.has(f.department)) {
          deptMap.set(f.department, { count: 0, total: 0 });
        }
        const data = deptMap.get(f.department);
        data.count++;
        data.total += f.rating;
      });

      const depts = await departmentService.getAll();
      const topDepts = Array.from(deptMap.entries())
        .map(([id, data]) => ({
          id,
          name: depts.find((d) => d.id === id)?.name.en || "Unknown",
          rating: data.count > 0 ? (data.total / data.count).toFixed(1) : "0",
          feedback: data.count,
        }))
        .sort((a, b) => b.feedback - a.feedback)
        .slice(0, 4);

      return topDepts;
    } catch (error) {
      console.error("Error loading top departments:", error);
      return [];
    }
  };

  const generateRecentActivities = (recentFeed) => {
    const activities = [];

    recentFeed.forEach((f) => {
      activities.push({
        id: `feedback-${f._id || f.id}`,
        user: f.visitor || "Anonymous",
        action: `Left feedback for ${f.deptName}`,
        time: formatTimeAgo(new Date(f.createdAt)),
        icon: "⭐",
        type: "feedback",
      });
    });

    return activities
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 5);
  };

  // ============= MAIN DATA LOADING FUNCTION =============

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      const [
        departments,
        feedbackStats,
        buildingStats,
        recentFeed,
        deptRatings,
        trends,
      ] = await Promise.all([
        departmentService.getAll(),
        feedbackService.getStats(),
        departmentService.getBuildingStats(),
        feedbackService.getAll({ limit: 5 }),
        getDepartmentRatings(),
        getVisitorTrends(),
      ]);

      setStats({
        totalDepts: departments.length,
        totalFeedback: feedbackStats.total || 0,
        avgRating: feedbackStats.average || 0,
        pendingFeedback: feedbackStats.pending || 0,
        buildingA: buildingStats?.A || { depts: 0, floors: 0, rating: 0 },
        buildingB: buildingStats?.B || { depts: 0, floors: 0, rating: 0 },
      });

      setRecentFeedback(recentFeed.slice(0, 5));
      setDepartmentRatings(deptRatings);
      setVisitorTrends(trends);
      setFeedbackDistribution(calculateFeedbackDistribution(feedbackStats));

      const topDepts = await getTopDepartments();
      setTopDepartments(topDepts);
      setRecentActivities(generateRecentActivities(recentFeed));
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's what's happening at MINT today.
          </p>
        </div>

        <div className="flex gap-2 bg-white rounded-xl shadow-lg p-1">
          {["day", "week", "month", "year"].map((range) => (
            <button
              key={range}
              disabled
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 cursor-not-allowed"
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Building Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow-xl p-6 border-l-8 border-emerald-500">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🏛️</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  MAIN
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Building A</h3>
              <p className="text-gray-500 text-sm">
                {stats.buildingA.depts} departments • {stats.buildingA.floors}{" "}
                floors
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-emerald-600">
                {stats.buildingA.rating.toFixed(1)}
              </div>
              <div className="text-yellow-400 text-sm">★★★★★</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border-l-8 border-blue-500">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🏢</span>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                  ANNEX
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Building B</h3>
              <p className="text-gray-500 text-sm">
                {stats.buildingB.depts} departments • {stats.buildingB.floors}{" "}
                floors
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">
                {stats.buildingB.rating.toFixed(1)}
              </div>
              <div className="text-yellow-400 text-sm">★★★★★</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={<FiGrid className="text-2xl" />}
          label="Total Departments"
          value={stats.totalDepts}
          color="emerald"
        />
        <StatCard
          icon={<FiStar className="text-2xl" />}
          label="Total Feedback"
          value={stats.totalFeedback}
          color="amber"
        />
        <StatCard
          icon={<FiThumbsUp className="text-2xl" />}
          label="Avg Rating"
          value={`${stats.avgRating}/5`}
          color="blue"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
              Department Ratings
            </h2>
            <Link
              to="/admin/departments"
              className="text-sm text-emerald-600 hover:text-emerald-700"
            >
              View All →
            </Link>
          </div>
          <div className="h-64">
            <Bar
              data={departmentRatings}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-teal-500 rounded-full"></span>
            Visitor Trends
          </h2>
          <div className="h-64 flex items-center justify-center">
            <p className="text-gray-400">Analytics coming soon</p>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all lg:col-span-1">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
            Feedback Distribution
          </h2>
          <div className="h-64">
            <Doughnut
              data={feedbackDistribution}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: "70%",
                plugins: { legend: { display: false } },
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {feedbackDistribution.labels?.map((label, index) => (
              <div key={label} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor:
                      feedbackDistribution.datasets[0]?.backgroundColor[
                        index
                      ] || "#ccc",
                  }}
                />
                <span className="text-sm text-gray-600">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
              Top Rated Departments
            </h2>
            <Link
              to="/admin/departments"
              className="text-sm text-emerald-600 hover:text-emerald-700"
            >
              View All →
            </Link>
          </div>
          <div className="space-y-4">
            {topDepartments.length > 0 ? (
              topDepartments.map((dept, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{dept.name}</p>
                      <p className="text-sm text-gray-500">
                        {dept.feedback} feedback
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600">
                      {dept.rating} ⭐
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">
                No feedback data yet
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg transition"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl">
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.user}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                  </div>
                  <span className="text-xs text-gray-400">{activity.time}</span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">
                No recent activity
              </p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-rose-500 rounded-full"></span>
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <QuickActionCard
              icon={<FiGrid />}
              title="Add Department"
              description="Create new department"
              color="emerald"
              link="/admin/departments"
            />
            <QuickActionCard
              icon={<FiStar />}
              title="View Feedback"
              description="Review recent feedback"
              color="amber"
              link="/admin/feedback"
            />
            <QuickActionCard
              icon={<FiUsers />}
              title="Manage Users"
              description="Add/remove admin users"
              color="blue"
              link="/admin/users"
            />
            <QuickActionCard
              icon={<FiDownload />}
              title="Export Report"
              description="Download analytics"
              color="purple"
              link="/admin/feedback"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => {
  const colors = {
    emerald: { bg: "from-emerald-500 to-teal-500" },
    amber: { bg: "from-amber-500 to-orange-500" },
    blue: { bg: "from-blue-500 to-indigo-500" },
    purple: { bg: "from-purple-500 to-pink-500" },
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all transform hover:scale-105">
      <div className="flex items-center mb-4">
        <div
          className={`p-3 rounded-xl bg-gradient-to-r ${colors[color].bg} text-white`}
        >
          {icon}
        </div>
      </div>
      <h3 className="text-gray-600 text-sm mb-1">{label}</h3>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  );
};

const QuickActionCard = ({ icon, title, description, color, link }) => {
  const colors = {
    emerald: "from-emerald-500 to-teal-500",
    amber: "from-amber-500 to-orange-500",
    blue: "from-blue-500 to-indigo-500",
    purple: "from-purple-500 to-pink-500",
  };

  return (
    <Link
      to={link}
      className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl hover:shadow-lg transition-all group"
    >
      <div
        className={`w-12 h-12 rounded-lg bg-gradient-to-r ${colors[color]} text-white flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  );
};

export default Dashboard;
