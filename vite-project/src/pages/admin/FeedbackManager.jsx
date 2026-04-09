import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiStar,
  FiDownload,
  FiFilter,
  FiSearch,
  FiEye,
  FiMessageCircle,
  FiCheckCircle,
  FiClock,
  FiMoreVertical,
  FiMail,
  FiPrinter,
  FiTrendingUp,
  FiCalendar,
  FiThumbsUp,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { feedbackService } from "../../services/feedbackService";
import { departmentService } from "../../services/departmentService";
import { toast, Toaster } from "react-hot-toast";

const FeedbackManager = () => {
  const [loading, setLoading] = useState(true);
  const [feedbackData, setFeedbackData] = useState([]);
  const [, setDepartments] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseText, setResponseText] = useState("");
  const [stats, setStats] = useState({
    total: 0,
    average: "0",
    fiveStar: 0,
    fourStar: 0,
    threeStar: 0,
    pending: 0,
    buildingA: 0,
    buildingB: 0,
    responseRate: 0,
  });

  useEffect(() => {
    loadFeedbackData();
  }, []);

  const loadFeedbackData = async () => {
    try {
      setLoading(true);

      const [feedback, depts, feedbackStats] = await Promise.all([
        feedbackService.getAll(),
        departmentService.getAll(),
        feedbackService.getStats(),
      ]);

      const enrichedFeedback = feedback.map((f) => {
        const dept = depts.find((d) => d.id === f.department);
        return {
          ...f,
          deptName: dept ? dept.name.en : "⚠️ Unknown Department",
          building: dept ? dept.building : null,
        };
      });

      setFeedbackData(enrichedFeedback);
      setDepartments(depts);

      const buildingA = enrichedFeedback.filter(
        (f) => f.building === "A",
      ).length;
      const buildingB = enrichedFeedback.filter(
        (f) => f.building === "B",
      ).length;

      setStats({
        total: feedbackStats.total || 0,
        average: feedbackStats.average || "0",
        fiveStar: feedbackStats.fiveStar || 0,
        fourStar: feedbackStats.fourStar || 0,
        threeStar: feedbackStats.threeStar || 0,
        pending: feedbackStats.pending || 0,
        buildingA,
        buildingB,
        responseRate: feedbackStats.total
          ? Math.round(
              ((feedbackStats.total - feedbackStats.pending) /
                feedbackStats.total) *
                100,
            )
          : 0,
      });
    } catch (error) {
      console.error("Failed to load feedback:", error);
      toast.error("Failed to load feedback data");
    } finally {
      setLoading(false);
    }
  };

  const filteredFeedback = feedbackData.filter((f) => {
    if (filter !== "all" && f.rating !== parseInt(filter)) return false;
    if (
      search &&
      !f.deptName?.toLowerCase().includes(search.toLowerCase()) &&
      !f.comment?.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    if (dateRange === "today") {
      const today = new Date().toISOString().split("T")[0];
      if (f.date !== today) return false;
    }
    return true;
  });

  const handleRespond = (feedback) => {
    setSelectedFeedback(feedback);
    setResponseText(feedback.response || "");
    setShowResponseModal(true);
  };

  const handleSubmitResponse = async () => {
    if (!responseText.trim()) {
      toast.error("Please enter a response");
      return;
    }

    try {
      await feedbackService.respond(selectedFeedback._id, responseText);
      toast.success("Response sent successfully");
      setShowResponseModal(false);
      loadFeedbackData();
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to send response");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      try {
        await feedbackService.delete(id);
        toast.success("Feedback deleted successfully");
        loadFeedbackData();
      // eslint-disable-next-line no-unused-vars
      } catch (error) {
        toast.error("Failed to delete feedback");
      }
    }
  };

  const handleExport = () => {
    const csvData = filteredFeedback.map((f) => ({
      Date: f.date,
      Department: f.deptName,
      Building: f.building || "Unknown",
      Rating: f.rating,
      Comment: f.comment,
      Visitor: f.visitor,
      Status: f.status,
    }));

    const csv = [
      Object.keys(csvData[0]).join(","),
      ...csvData.map((row) => Object.values(row).join(",")),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `feedback-export-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading feedback...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Feedback Management</h1>
            <p className="text-amber-100">
              Monitor, analyze and respond to visitor feedback
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-white/20 backdrop-blur rounded-xl hover:bg-white/30 transition flex items-center gap-2"
            >
              <FiDownload /> Export CSV
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-white/20 backdrop-blur rounded-xl hover:bg-white/30 transition flex items-center gap-2"
            >
              <FiPrinter /> Print Report
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        <StatCard label="Total" value={stats.total} color="slate" />
        <StatCard
          label="Avg Rating"
          value={stats.average}
          suffix="⭐"
          color="amber"
        />
        <StatCard label="5 Star" value={stats.fiveStar} color="emerald" />
        <StatCard label="4 Star" value={stats.fourStar} color="blue" />
        <StatCard label="3 Star" value={stats.threeStar} color="orange" />
        <StatCard label="Pending" value={stats.pending} color="purple" />
        <StatCard
          label="Response Rate"
          value={`${stats.responseRate}%`}
          color="green"
        />
      </div>

      {(stats.buildingA > 0 || stats.buildingB > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stats.buildingA > 0 && (
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-8 border-emerald-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏛️</span>
                  <span className="font-semibold text-gray-900">
                    Building A
                  </span>
                </div>
                <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  {stats.buildingA} feedback
                </span>
              </div>
            </div>
          )}
          {stats.buildingB > 0 && (
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-8 border-blue-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏢</span>
                  <span className="font-semibold text-gray-900">
                    Building B
                  </span>
                </div>
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                  {stats.buildingB} feedback
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by department or comment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 bg-white"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Star Only</option>
            <option value="4">4 Star Only</option>
            <option value="3">3 Star Only</option>
          </select>

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 bg-white"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      {filteredFeedback.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No feedback found
          </h3>
          <p className="text-gray-500">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFeedback.map((feedback) => (
            <div
              key={feedback._id || feedback.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-200 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg ${
                        feedback.rating === 5
                          ? "bg-emerald-500"
                          : feedback.rating === 4
                            ? "bg-blue-500"
                            : feedback.rating === 3
                              ? "bg-amber-500"
                              : "bg-red-500"
                      }`}
                    >
                      {feedback.rating}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-gray-900">
                          {feedback.deptName}
                        </h3>
                        {feedback.building && (
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              feedback.building === "A"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {feedback.building === "A"
                              ? "🏛️ Bldg A"
                              : "🏢 Bldg B"}
                          </span>
                        )}
                        {feedback.status === "pending" && (
                          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <FiClock className="text-xs" /> Pending
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>
                          {feedback.date ||
                            new Date(
                              feedback.createdAt,
                            ).toLocaleDateString()}{" "}
                          at {feedback.time}
                        </span>
                        <span>•</span>
                        <span>{feedback.visitor || "Anonymous"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRespond(feedback)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="View Details"
                    >
                      <FiEye />
                    </button>
                    <button
                      onClick={() => handleRespond(feedback)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                      title="Respond"
                    >
                      <FiMessageCircle />
                    </button>
                    <button
                      onClick={() => handleDelete(feedback._id || feedback.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Delete"
                    >
                      <FiMoreVertical />
                    </button>
                  </div>
                </div>

                <div className="ml-16">
                  <p className="text-gray-700 mb-3">{feedback.comment}</p>

                  {feedback.response && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg mb-3">
                      <p className="text-sm text-green-700">
                        <span className="font-semibold">Response:</span>{" "}
                        {feedback.response}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-4">
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar
                          key={i}
                          className={i < feedback.rating ? "fill-current" : ""}
                        />
                      ))}
                    </div>

                    {feedback.status === "pending" ? (
                      <button
                        onClick={() => handleRespond(feedback)}
                        className="text-amber-600 hover:text-amber-700 font-medium text-sm flex items-center gap-1"
                      >
                        <FiMessageCircle /> Respond
                      </button>
                    ) : (
                      <span className="text-green-600 text-sm flex items-center gap-1">
                        <FiCheckCircle /> Responded
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showResponseModal && selectedFeedback && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-6 rounded-t-2xl flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">
                Respond to Feedback
              </h2>
              <button
                onClick={() => setShowResponseModal(false)}
                className="text-white hover:bg-white/20 rounded-lg p-1 transition"
              >
                <FiX size={24} />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-gray-500">Department</p>
                <p className="font-semibold">{selectedFeedback.deptName}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500">Visitor Comment</p>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {selectedFeedback.comment}
                </p>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Response
                </label>
                <textarea
                  rows="4"
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500"
                  placeholder="Type your response..."
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowResponseModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitResponse}
                  className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
                >
                  Send Response
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value, suffix = "", color }) => {
  const colors = {
    slate: "from-slate-500 to-slate-600",
    amber: "from-amber-500 to-orange-500",
    emerald: "from-emerald-500 to-teal-500",
    blue: "from-blue-500 to-indigo-500",
    orange: "from-orange-500 to-red-500",
    purple: "from-purple-500 to-pink-500",
    green: "from-green-500 to-emerald-500",
  };

  return (
    <div
      className={`bg-gradient-to-r ${colors[color]} rounded-xl p-4 text-white shadow-sm`}
    >
      <p className="text-sm opacity-90 mb-1">{label}</p>
      <p className="text-2xl font-bold">
        {value}
        {suffix}
      </p>
    </div>
  );
};

export default FeedbackManager;
