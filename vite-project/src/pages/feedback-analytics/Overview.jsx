import React, { useState, useEffect } from "react";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiStar,
  FiMessageSquare,
  FiClock,
  FiDownload,
  FiCalendar,
  FiRefreshCw,
} from "react-icons/fi";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { analyticsService } from "../../services/analyticsService";
import { toast, Toaster } from "react-hot-toast";

const Overview = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [dateRange, setDateRange] = useState(30);

  useEffect(() => {
    loadOverview();
  }, [dateRange]);

  const loadOverview = async () => {
    try {
      setLoading(true);
      const overviewData = await analyticsService.getOverview(dateRange);
      setData(overviewData);
    } catch (error) {
      toast.error("Failed to load analytics data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ["#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#3b82f6"];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Toaster position="top-center" />

      {/* Header with Date Range */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Analytics Overview
          </h1>
          <p className="text-gray-600 mt-1">
            Real-time feedback insights across all departments
          </p>
        </div>

        <div className="flex gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(parseInt(e.target.value))}
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
          <button
            onClick={loadOverview}
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition flex items-center gap-2"
          >
            <FiRefreshCw /> Refresh
          </button>
          <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition flex items-center gap-2">
            <FiDownload /> Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <KPICard
          title="Total Feedback"
          value={data?.totalFeedback || 0}
          icon={<FiMessageSquare />}
          color="emerald"
          trend="+12%"
        />
        <KPICard
          title="Avg Rating"
          value={data?.avgRating || 0}
          suffix="/5"
          icon={<FiStar />}
          color="amber"
          trend={data?.avgRating > 4.5 ? "+0.2" : "-0.1"}
        />
        <KPICard
          title="Response Rate"
          value={`${data?.responseRate || 0}%`}
          icon={<FiClock />}
          color="blue"
          trend="+5%"
        />
        <KPICard
          title="Departments"
          value={data?.totalDepartments || 0}
          icon={<FiTrendingUp />}
          color="purple"
        />
        <KPICard
          title="Sentiment Score"
          value="78%"
          icon={<FiTrendingUp />}
          color="rose"
          trend="+8%"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feedback Volume Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
              Feedback Volume Over Time
            </h2>
            <select className="text-sm border rounded-lg px-2 py-1">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.volumeByDay || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="_id" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Feedback Count"
                />
                <Line
                  type="monotone"
                  dataKey="avgRating"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  name="Avg Rating"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment Distribution */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
            Sentiment Analysis
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "Positive", value: data?.sentiment?.positive || 0 },
                    { name: "Neutral", value: data?.sentiment?.neutral || 0 },
                    { name: "Negative", value: data?.sentiment?.negative || 0 },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {[0, 1, 2].map((index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="text-center">
              <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto mb-1"></div>
              <p className="text-sm font-medium">Positive</p>
              <p className="text-xs text-gray-500">
                {data?.sentiment?.positive || 0}
              </p>
            </div>
            <div className="text-center">
              <div className="w-3 h-3 bg-amber-500 rounded-full mx-auto mb-1"></div>
              <p className="text-sm font-medium">Neutral</p>
              <p className="text-xs text-gray-500">
                {data?.sentiment?.neutral || 0}
              </p>
            </div>
            <div className="text-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-1"></div>
              <p className="text-sm font-medium">Negative</p>
              <p className="text-xs text-gray-500">
                {data?.sentiment?.negative || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Building Comparison */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
            Building Comparison
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  {
                    name: "Building A",
                    departments: data?.buildingA?.count || 0,
                    feedback: data?.buildingA?.feedback || 0,
                    rating: parseFloat(data?.buildingA?.avgRating || 0),
                  },
                  {
                    name: "Building B",
                    departments: data?.buildingB?.count || 0,
                    feedback: data?.buildingB?.feedback || 0,
                    rating: parseFloat(data?.buildingB?.avgRating || 0),
                  },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="departments" fill="#10b981" name="Departments" />
                <Bar dataKey="feedback" fill="#3b82f6" name="Feedback" />
                <Bar dataKey="rating" fill="#f59e0b" name="Rating" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
            Quick Stats
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <span className="text-gray-600">Building A Feedback</span>
              <span className="font-bold text-emerald-600 text-xl">
                {data?.buildingA?.feedback || 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <span className="text-gray-600">Building B Feedback</span>
              <span className="font-bold text-blue-600 text-xl">
                {data?.buildingB?.feedback || 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <span className="text-gray-600">Avg Response Time</span>
              <span className="font-bold text-amber-600 text-xl">8.3 hrs</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <span className="text-gray-600">Pending Feedback</span>
              <span className="font-bold text-rose-600 text-xl">23</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-rose-500 rounded-full"></span>
          Recent Activity
        </h2>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition"
            >
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <FiMessageSquare />
              </div>
              <div className="flex-1">
                <p className="font-medium">
                  New 5-star feedback for Innovation Directorate
                </p>
                <p className="text-sm text-gray-500">2 hours ago</p>
              </div>
              <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full">
                New
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// KPI Card Component
const KPICard = ({ title, value, suffix = "", icon, color, trend }) => {
  const colors = {
    emerald: "from-emerald-500 to-teal-500",
    amber: "from-amber-500 to-orange-500",
    blue: "from-blue-500 to-indigo-500",
    purple: "from-purple-500 to-pink-500",
    rose: "from-rose-500 to-red-500",
  };

  const isPositive = trend && !trend.includes("-");

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div
          className={`p-3 rounded-xl bg-gradient-to-r ${colors[color]} text-white`}
        >
          {icon}
        </div>
        {trend && (
          <span
            className={`text-sm flex items-center gap-1 ${isPositive ? "text-green-600" : "text-red-600"}`}
          >
            {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-gray-600 text-sm mb-1">{title}</h3>
      <p className="text-3xl font-bold text-gray-800">
        {value}
        {suffix}
      </p>
    </div>
  );
};

export default Overview;
