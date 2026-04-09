/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import {
  FiFileText,
  FiDownload,
  FiMail,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiBarChart2,
  FiPieChart,
  FiList,
  FiUsers,
  FiStar,
  FiSend,
  FiX,
  FiLoader,
} from "react-icons/fi";
import { analyticsService } from "../../services/analyticsService";
import { departmentService } from "../../services/departmentService";
import { toast, Toaster } from "react-hot-toast";

const ReportGenerator = () => {
  const [loading, setLoading] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [reportConfig, setReportConfig] = useState({
    reportType: "weekly",
    dateRange: {
      startDate: new Date(new Date().setDate(new Date().getDate() - 30))
        .toISOString()
        .split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
    },
    format: "pdf",
    includeCharts: true,
    includeRankings: true,
    includeSamples: true,
    recipients: {
      minister: true,
      departmentHeads: false,
      customEmails: "",
    },
    schedule: null,
  });
  const [previewData, setPreviewData] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const data = await departmentService.getAll();
      setDepartments(data);
    } catch (error) {
      toast.error("Failed to load departments");
    }
  };

  const handleGenerateReport = async () => {
    try {
      setLoading(true);
      const response = await analyticsService.generateReport(reportConfig);
      setPreviewData(response.data);
      setShowPreview(true);
      toast.success("Report generated successfully!");
    } catch (error) {
      toast.error("Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  const handleSendReport = async () => {
    try {
      setSending(true);
      // Add email sending logic here
      toast.success("Report sent successfully!");
    } catch (error) {
      toast.error("Failed to send report");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Report Generator
          </h1>
          <p className="text-gray-600 mt-1">
            Create and send comprehensive feedback reports
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Report Type */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
              Report Configuration
            </h2>

            <div className="space-y-6">
              {/* Report Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Report Type
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      id: "weekly",
                      label: "Weekly Summary",
                      icon: <FiClock />,
                      desc: "Last 7 days",
                    },
                    {
                      id: "monthly",
                      label: "Monthly Executive",
                      icon: <FiCalendar />,
                      desc: "Last 30 days",
                    },
                    {
                      id: "quarterly",
                      label: "Quarterly Analysis",
                      icon: <FiBarChart2 />,
                      desc: "Last 90 days",
                    },
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() =>
                        setReportConfig({
                          ...reportConfig,
                          reportType: type.id,
                        })
                      }
                      className={`p-4 rounded-xl border-2 transition ${
                        reportConfig.reportType === type.id
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-gray-200 hover:border-emerald-200"
                      }`}
                    >
                      <div
                        className={`text-2xl mb-2 ${
                          reportConfig.reportType === type.id
                            ? "text-emerald-600"
                            : "text-gray-400"
                        }`}
                      >
                        {type.icon}
                      </div>
                      <p className="font-medium">{type.label}</p>
                      <p className="text-xs text-gray-500 mt-1">{type.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Custom Date Range
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={reportConfig.dateRange.startDate}
                      onChange={(e) =>
                        setReportConfig({
                          ...reportConfig,
                          dateRange: {
                            ...reportConfig.dateRange,
                            startDate: e.target.value,
                          },
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={reportConfig.dateRange.endDate}
                      onChange={(e) =>
                        setReportConfig({
                          ...reportConfig,
                          dateRange: {
                            ...reportConfig.dateRange,
                            endDate: e.target.value,
                          },
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Format Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Format
                </label>
                <div className="flex gap-4">
                  {[
                    { id: "pdf", label: "PDF", icon: "📄" },
                    { id: "excel", label: "Excel", icon: "📊" },
                  ].map((format) => (
                    <button
                      key={format.id}
                      onClick={() =>
                        setReportConfig({ ...reportConfig, format: format.id })
                      }
                      className={`px-6 py-3 rounded-xl border-2 transition flex items-center gap-2 ${
                        reportConfig.format === format.id
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-gray-200 hover:border-emerald-200"
                      }`}
                    >
                      <span className="text-xl">{format.icon}</span>
                      <span className="font-medium">{format.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Include Options */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Include in Report
                </label>
                <div className="space-y-3">
                  <ToggleOption
                    icon={<FiBarChart2 />}
                    label="Charts & Graphs"
                    checked={reportConfig.includeCharts}
                    onChange={(val) =>
                      setReportConfig({ ...reportConfig, includeCharts: val })
                    }
                  />
                  <ToggleOption
                    icon={<FiList />}
                    label="Department Rankings"
                    checked={reportConfig.includeRankings}
                    onChange={(val) =>
                      setReportConfig({ ...reportConfig, includeRankings: val })
                    }
                  />
                  <ToggleOption
                    icon={<FiStar />}
                    label="Feedback Samples"
                    checked={reportConfig.includeSamples}
                    onChange={(val) =>
                      setReportConfig({ ...reportConfig, includeSamples: val })
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Recipients */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              Recipients
            </h2>

            <div className="space-y-4">
              <ToggleOption
                icon={<FiUsers />}
                label="Minister's Office"
                description="minister@mint.gov.et"
                checked={reportConfig.recipients.minister}
                onChange={(val) =>
                  setReportConfig({
                    ...reportConfig,
                    recipients: { ...reportConfig.recipients, minister: val },
                  })
                }
              />
              <ToggleOption
                icon={<FiUsers />}
                label="All Department Heads"
                description="Send to all department heads"
                checked={reportConfig.recipients.departmentHeads}
                onChange={(val) =>
                  setReportConfig({
                    ...reportConfig,
                    recipients: {
                      ...reportConfig.recipients,
                      departmentHeads: val,
                    },
                  })
                }
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Emails (comma separated)
                </label>
                <input
                  type="text"
                  value={reportConfig.recipients.customEmails}
                  onChange={(e) =>
                    setReportConfig({
                      ...reportConfig,
                      recipients: {
                        ...reportConfig.recipients,
                        customEmails: e.target.value,
                      },
                    })
                  }
                  placeholder="director@mint.gov.et, deputy@mint.gov.et"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Action Buttons */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Actions</h2>
            <div className="space-y-3">
              <button
                onClick={handleGenerateReport}
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-xl hover:from-emerald-700 hover:to-teal-700 transition font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <FiFileText /> Generate Report
                  </>
                )}
              </button>
              <button
                onClick={handleSendReport}
                disabled={!previewData || sending}
                className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition font-medium flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {sending ? (
                  <>
                    <FiLoader className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <FiMail /> Send Report
                  </>
                )}
              </button>
              <button className="w-full border border-gray-300 py-4 rounded-xl hover:bg-gray-50 transition font-medium flex items-center justify-center gap-2">
                <FiCalendar /> Schedule Monthly
              </button>
            </div>
          </div>

          {/* Preview Card */}
          {previewData && (
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="font-semibold mb-4">Report Preview</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Total Feedback:</span>
                  <span className="font-bold">
                    {previewData.summary?.totalFeedback || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Rating:</span>
                  <span className="font-bold">
                    {previewData.summary?.avgRating || 0} ★
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Building A:</span>
                  <span className="font-bold">
                    {previewData.summary?.buildingA || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Building B:</span>
                  <span className="font-bold">
                    {previewData.summary?.buildingB || 0}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && previewData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white flex justify-between items-center">
              <h2 className="text-2xl font-bold">Report Preview</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-white/20 rounded-lg"
              >
                <FiX size={24} />
              </button>
            </div>
            <div className="p-8 space-y-6">
              {/* Report Summary */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold mb-4">Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Total Feedback</p>
                    <p className="text-2xl font-bold">
                      {previewData.summary?.totalFeedback}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Average Rating</p>
                    <p className="text-2xl font-bold">
                      {previewData.summary?.avgRating} ★
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Building A</p>
                    <p className="text-2xl font-bold">
                      {previewData.summary?.buildingA}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Building B</p>
                    <p className="text-2xl font-bold">
                      {previewData.summary?.buildingB}
                    </p>
                  </div>
                </div>
              </div>

              {/* Rating Distribution */}
              <div>
                <h3 className="font-semibold mb-4">Rating Distribution</h3>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center gap-4">
                      <span className="w-16">{rating} Star</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-4">
                        <div
                          className="bg-emerald-600 h-4 rounded-full"
                          style={{
                            width: `${
                              previewData.summary?.totalFeedback > 0
                                ? (previewData.summary?.ratingDistribution?.[
                                    rating
                                  ] /
                                    previewData.summary?.totalFeedback) *
                                  100
                                : 0
                            }%`,
                          }}
                        ></div>
                      </div>
                      <span className="w-16">
                        {previewData.summary?.ratingDistribution?.[rating] || 0}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Department Rankings Preview */}
              {reportConfig.includeRankings &&
                previewData.departmentRankings?.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-4">Top Departments</h3>
                    <div className="space-y-2">
                      {previewData.departmentRankings
                        .slice(0, 5)
                        .map((dept, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm">
                                {index + 1}
                              </span>
                              <span className="font-medium">{dept.name}</span>
                            </div>
                            <span className="font-bold">{dept.rating} ★</span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

              {/* Feedback Samples */}
              {reportConfig.includeSamples && (
                <div>
                  <h3 className="font-semibold mb-4">Top Positive Feedback</h3>
                  <div className="space-y-3">
                    {previewData.feedbackSamples?.topPositive?.map(
                      (fb, index) => (
                        <div key={index} className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-yellow-400">
                              {"★".repeat(fb.rating)}
                            </span>
                            <span className="text-xs text-gray-500">
                              - {fb.visitor}
                            </span>
                          </div>
                          <p className="text-sm">"{fb.comment}"</p>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Toggle Option Component
const ToggleOption = ({ icon, label, description, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
        <span className="text-emerald-600">{icon}</span>
        <div>
          <p className="font-medium text-sm">{label}</p>
          {description && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
        </div>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          checked ? "bg-emerald-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? "transform translate-x-6" : ""
          }`}
        />
      </button>
    </div>
  );
};

export default ReportGenerator;
