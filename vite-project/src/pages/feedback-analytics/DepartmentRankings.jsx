/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiStar,
  FiTrendingUp,
  FiTrendingDown,
  FiMinus,
  FiFilter,
  FiSearch,
  FiDownload,
  FiEye,
} from "react-icons/fi";
import { analyticsService } from "../../services/analyticsService";
import { toast, Toaster } from "react-hot-toast";

const DepartmentRankings = () => {
  const [loading, setLoading] = useState(true);
  const [rankings, setRankings] = useState([]);
  const [filteredRankings, setFilteredRankings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [buildingFilter, setBuildingFilter] = useState("all");
  const [sortBy, setSortBy] = useState("rating");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    loadRankings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    filterRankings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rankings, searchTerm, buildingFilter]);

  const loadRankings = async () => {
    try {
      setLoading(true);
      const data = await analyticsService.getRankings({
        sortBy,
        order: sortOrder,
      });

      // Safe check - ensure data is an array
      const rankingsData = Array.isArray(data) ? data : [];
      setRankings(rankingsData);
      setFilteredRankings(rankingsData);
    } catch (error) {
      console.error("Error loading rankings:", error);
      toast.error("Failed to load rankings");
      setRankings([]);
      setFilteredRankings([]);
    } finally {
      setLoading(false);
    }
  };

  const filterRankings = () => {
    let filtered = [...rankings];

    // Apply building filter
    if (buildingFilter !== "all") {
      filtered = filtered.filter((d) => d?.building === buildingFilter);
    }

    // Apply search - safe name access
    if (searchTerm) {
      filtered = filtered.filter((d) => {
        const deptName = d?.name?.en || d?.name || "";
        return deptName.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    setFilteredRankings(filtered);
  };

  const handleSort = (field) => {
    const newOrder = sortBy === field && sortOrder === "desc" ? "asc" : "desc";
    setSortBy(field);
    setSortOrder(newOrder);

    const sorted = [...filteredRankings].sort((a, b) => {
      let aVal = a?.[field];
      let bVal = b?.[field];

      if (field === "name") {
        aVal = a?.name?.en || a?.name || "";
        bVal = b?.name?.en || b?.name || "";
      }

      if (newOrder === "desc") {
        return aVal < bVal ? 1 : -1;
      } else {
        return aVal > bVal ? 1 : -1;
      }
    });

    setFilteredRankings(sorted);
  };

  const getTrendIcon = (trend) => {
    if (trend > 0.1) return <FiTrendingUp className="text-green-600" />;
    if (trend < -0.1) return <FiTrendingDown className="text-red-600" />;
    return <FiMinus className="text-gray-400" />;
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading rankings...</p>
        </div>
      </div>
    );
  }

  // Empty state
  if (!rankings || rankings.length === 0) {
    return (
      <div className="space-y-6">
        <Toaster position="top-center" />
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Department Rankings
            </h1>
            <p className="text-gray-600 mt-1">
              Performance leaderboard based on feedback
            </p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Data Available
          </h3>
          <p className="text-gray-500">
            Add departments and feedback to see rankings
          </p>
          <Link
            to="/admin/departments"
            className="inline-block mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Add Departments
          </Link>
        </div>
      </div>
    );
  }

  // Get top performers safely
  const topPerformer = [...rankings].sort(
    (a, b) => (b?.rating || 0) - (a?.rating || 0),
  )[0];
  const mostResponsive = [...rankings].sort(
    (a, b) => (b?.responseRate || 0) - (a?.responseRate || 0),
  )[0];
  const mostFeedback = [...rankings].sort(
    (a, b) => (b?.totalFeedback || 0) - (a?.totalFeedback || 0),
  )[0];

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Department Rankings
          </h1>
          <p className="text-gray-600 mt-1">
            Performance leaderboard based on feedback
          </p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition flex items-center gap-2">
          <FiDownload /> Export Rankings
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <select
            value={buildingFilter}
            onChange={(e) => setBuildingFilter(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Buildings</option>
            <option value="A">Building A (Main) 🏛️</option>
            <option value="B">Building B (Annex) 🏢</option>
          </select>
        </div>
      </div>

      {/* Rankings Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Rank
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-medium text-gray-500 cursor-pointer"
                  onClick={() => handleSort("name")}
                >
                  Department{" "}
                  {sortBy === "name" && (sortOrder === "desc" ? "↓" : "↑")}
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Building
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-medium text-gray-500 cursor-pointer"
                  onClick={() => handleSort("rating")}
                >
                  Rating{" "}
                  {sortBy === "rating" && (sortOrder === "desc" ? "↓" : "↑")}
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-medium text-gray-500 cursor-pointer"
                  onClick={() => handleSort("totalFeedback")}
                >
                  Feedback{" "}
                  {sortBy === "totalFeedback" &&
                    (sortOrder === "desc" ? "↓" : "↑")}
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-medium text-gray-500 cursor-pointer"
                  onClick={() => handleSort("responseRate")}
                >
                  Response %{" "}
                  {sortBy === "responseRate" &&
                    (sortOrder === "desc" ? "↓" : "↑")}
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Trend
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRankings.map((dept, index) => (
                <tr
                  key={dept?.id || index}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4">
                    <div
                      className={`
                      w-8 h-8 rounded-full flex items-center justify-center font-bold
                      ${
                        index === 0
                          ? "bg-yellow-400 text-white"
                          : index === 1
                            ? "bg-gray-300 text-gray-700"
                            : index === 2
                              ? "bg-amber-600 text-white"
                              : "bg-gray-100 text-gray-600"
                      }
                    `}
                    >
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold">
                        {dept?.name?.en || dept?.name || "Unknown"}
                      </p>
                      <p className="text-xs text-gray-500">
                        Floor {dept?.floor || "?"} · Room {dept?.room || "?"}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        dept?.building === "A"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {dept?.building === "A"
                        ? "🏛️ A"
                        : dept?.building === "B"
                          ? "🏢 B"
                          : "❓"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">
                        {(dept?.rating || 0).toFixed(1)}
                      </span>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={
                              i < Math.round(dept?.rating || 0)
                                ? "fill-current"
                                : ""
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium">
                      {dept?.totalFeedback || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-emerald-600 h-2 rounded-full"
                          style={{ width: `${dept?.responseRate || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm">
                        {dept?.responseRate || 0}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      {getTrendIcon(dept?.trend || 0)}
                      <span
                        className={`text-sm ${
                          (dept?.trend || 0) > 0.1
                            ? "text-green-600"
                            : (dept?.trend || 0) < -0.1
                              ? "text-red-600"
                              : "text-gray-400"
                        }`}
                      >
                        {(dept?.trend || 0) > 0 ? "+" : ""}
                        {(dept?.trend || 0).toFixed(2)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/feedback-analytics/department/${dept?.id}`}
                      className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition inline-block"
                    >
                      <FiEye />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
          <p className="text-emerald-100 mb-2">🏆 Top Performer</p>
          <p className="text-2xl font-bold">
            {topPerformer?.name?.en || "N/A"}
          </p>
          <p className="text-emerald-100 mt-2">
            ★ {(topPerformer?.rating || 0).toFixed(1)}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl p-6 text-white">
          <p className="text-blue-100 mb-2">📞 Most Responsive</p>
          <p className="text-2xl font-bold">
            {mostResponsive?.name?.en || "N/A"}
          </p>
          <p className="text-blue-100 mt-2">
            {mostResponsive?.responseRate || 0}% response rate
          </p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-6 text-white">
          <p className="text-amber-100 mb-2">📊 Most Feedback</p>
          <p className="text-2xl font-bold">
            {mostFeedback?.name?.en || "N/A"}
          </p>
          <p className="text-amber-100 mt-2">
            {mostFeedback?.totalFeedback || 0} total feedback
          </p>
        </div>
      </div>
    </div>
  );
};

export default DepartmentRankings;
