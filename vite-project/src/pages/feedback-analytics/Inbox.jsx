/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import {
  FiInbox,
  FiStar,
  FiFilter,
  FiSearch,
  FiMessageCircle,
  FiCheckCircle,
  FiClock,
  FiUser,
  FiCalendar,
  FiMoreVertical,
  FiEye,
  FiMail,
  FiDownload,
  FiRefreshCw,
  FiX,
  FiLoader,
  FiSend,
} from "react-icons/fi";
import { analyticsService } from "../../services/analyticsService";
import { departmentService } from "../../services/departmentService";
import { toast, Toaster } from "react-hot-toast";

const Inbox = () => {
  const [loading, setLoading] = useState(true);
  const [feedbacks, setFeedbacks] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseText, setResponseText] = useState("");
  const [filters, setFilters] = useState({
    status: "all",
    building: "all",
    rating: "all",
    department: "all",
    search: "",
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 1,
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadFeedbacks();
  }, [filters, pagination.page]);

  const loadData = async () => {
    try {
      const depts = await departmentService.getAll();
      setDepartments(depts);
    } catch (error) {
      toast.error("Failed to load departments");
    }
  };

  const loadFeedbacks = async () => {
    try {
      setLoading(true);
      const params = {
        status: filters.status !== "all" ? filters.status : undefined,
        building: filters.building !== "all" ? filters.building : undefined,
        rating: filters.rating !== "all" ? parseInt(filters.rating) : undefined,
        department:
          filters.department !== "all" ? filters.department : undefined,
        page: pagination.page,
        limit: pagination.limit,
      };

      const response = await analyticsService.getInbox(params);
      setFeedbacks(response.data || []);
      setPagination(
        response.pagination || { page: 1, limit: 20, total: 0, pages: 1 },
      );
    } catch (error) {
      toast.error("Failed to load feedback");
    } finally {
      setLoading(false);
    }
  };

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
      await analyticsService.respondToFeedback(
        selectedFeedback._id,
        responseText,
      );
      toast.success("Response sent successfully");
      setShowResponseModal(false);
      loadFeedbacks();
    } catch (error) {
      toast.error("Failed to send response");
    }
  };

  const getStatusBadge = (feedback) => {
    if (feedback.response) {
      return (
        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1">
          <FiCheckCircle /> Responded
        </span>
      );
    }
    return (
      <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs flex items-center gap-1">
        <FiClock /> Pending
      </span>
    );
  };

  const getRatingColor = (rating) => {
    switch (rating) {
      case 5:
        return "bg-emerald-500";
      case 4:
        return "bg-blue-500";
      case 3:
        return "bg-amber-500";
      default:
        return "bg-red-500";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Feedback Inbox
          </h1>
          <p className="text-gray-600 mt-1">
            Manage and respond to visitor feedback
          </p>
        </div>
        <button
          onClick={loadFeedbacks}
          className="px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition flex items-center gap-2"
        >
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <InboxStatCard
          title="Total Feedback"
          value={pagination.total}
          icon={<FiInbox />}
          color="emerald"
        />
        <InboxStatCard
          title="Pending"
          value={feedbacks.filter((f) => !f.response).length}
          icon={<FiClock />}
          color="amber"
        />
        <InboxStatCard
          title="Responded"
          value={feedbacks.filter((f) => f.response).length}
          icon={<FiCheckCircle />}
          color="blue"
        />
        <InboxStatCard
          title="Avg Response"
          value="8.3h"
          icon={<FiMail />}
          color="purple"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search comments..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value, page: 1 })
              }
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Status Filter */}
          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value, page: 1 })
            }
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="responded">Responded</option>
          </select>

          {/* Building Filter */}
          <select
            value={filters.building}
            onChange={(e) =>
              setFilters({ ...filters, building: e.target.value, page: 1 })
            }
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Buildings</option>
            <option value="A">Building A 🏛️</option>
            <option value="B">Building B 🏢</option>
          </select>

          {/* Rating Filter */}
          <select
            value={filters.rating}
            onChange={(e) =>
              setFilters({ ...filters, rating: e.target.value, page: 1 })
            }
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Star ⭐⭐⭐⭐⭐</option>
            <option value="4">4 Star ⭐⭐⭐⭐</option>
            <option value="3">3 Star ⭐⭐⭐</option>
            <option value="2">2 Star ⭐⭐</option>
            <option value="1">1 Star ⭐</option>
          </select>

          {/* Department Filter */}
          <select
            value={filters.department}
            onChange={(e) =>
              setFilters({ ...filters, department: e.target.value, page: 1 })
            }
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Departments</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Feedback List */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading feedback...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {feedbacks.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No feedback found
              </h3>
              <p className="text-gray-500">Try adjusting your filters</p>
            </div>
          ) : (
            feedbacks.map((feedback) => (
              <div
                key={feedback._id}
                className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    {/* Rating Badge */}
                    <div
                      className={`w-12 h-12 rounded-xl ${getRatingColor(feedback.rating)} text-white flex items-center justify-center font-bold text-lg`}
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
                            className={`text-xs px-2 py-1 rounded-full ${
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
                        {getStatusBadge(feedback)}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <FiUser className="text-xs" />{" "}
                          {feedback.visitor || "Anonymous"}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <FiCalendar className="text-xs" />{" "}
                          {formatDate(feedback.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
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
                    <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition">
                      <FiMoreVertical />
                    </button>
                  </div>
                </div>

                {/* Comment */}
                <div className="ml-16">
                  <p className="text-gray-700 mb-3">
                    {feedback.comment || "No comment provided"}
                  </p>

                  {/* Response if exists */}
                  {feedback.response && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg mb-3">
                      <p className="text-sm text-green-700">
                        <span className="font-semibold">Response:</span>{" "}
                        {feedback.response}
                      </p>
                    </div>
                  )}

                  {/* Rating Stars */}
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar
                          key={i}
                          className={i < feedback.rating ? "fill-current" : ""}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {feedback.rating}/5
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-gray-600">
                Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
                {Math.min(pagination.page * pagination.limit, pagination.total)}{" "}
                of {pagination.total}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setPagination({ ...pagination, page: pagination.page - 1 })
                  }
                  disabled={pagination.page === 1}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <button
                  onClick={() =>
                    setPagination({ ...pagination, page: pagination.page + 1 })
                  }
                  disabled={pagination.page === pagination.pages}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Response Modal */}
      {showResponseModal && selectedFeedback && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 rounded-t-2xl flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">
                Respond to Feedback
              </h2>
              <button
                onClick={() => setShowResponseModal(false)}
                className="text-white hover:bg-white/20 rounded-lg p-1"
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
                <div className="mt-1 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={`w-6 h-6 rounded ${getRatingColor(selectedFeedback.rating)} text-white flex items-center justify-center text-xs font-bold`}
                    >
                      {selectedFeedback.rating}
                    </div>
                    <span className="text-yellow-400 text-sm">
                      {"★".repeat(selectedFeedback.rating)}
                      {"☆".repeat(5 - selectedFeedback.rating)}
                    </span>
                  </div>
                  <p className="text-gray-700">
                    {selectedFeedback.comment || "No comment"}
                  </p>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Response
                </label>
                <textarea
                  rows="4"
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  placeholder="Type your response here..."
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowResponseModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitResponse}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 flex items-center gap-2"
                >
                  <FiSend /> Send Response
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Inbox Stat Card Component
const InboxStatCard = ({ title, value, icon, color }) => {
  const colors = {
    emerald: "from-emerald-500 to-teal-500",
    amber: "from-amber-500 to-orange-500",
    blue: "from-blue-500 to-indigo-500",
    purple: "from-purple-500 to-pink-500",
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div
          className={`p-3 rounded-xl bg-gradient-to-r ${colors[color]} text-white`}
        >
          {icon}
        </div>
      </div>
      <h3 className="text-gray-600 text-sm mb-1">{title}</h3>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  );
};

export default Inbox;
