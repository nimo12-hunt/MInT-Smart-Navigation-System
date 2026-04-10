import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { departmentService } from "../services/departmentService";
import { feedbackService } from "../services/feedbackService";
import {
  FiStar,
  FiSend,
  FiCheckCircle,
  FiArrowLeft,
  FiMapPin,
  FiClock,
  FiAward,
  FiLoader,
} from "react-icons/fi";
import { toast, Toaster } from "react-hot-toast";

const Feedback = () => {
  const { deptId } = useParams();
  const navigate = useNavigate();
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [visitor, setVisitor] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        setLoading(true);
        const data = await departmentService.getById(deptId);
        setDepartment(data);
        // eslint-disable-next-line no-unused-vars
      } catch (error) {
        toast.error("Failed to load department");
      } finally {
        setLoading(false);
      }
    };

    if (deptId) {
      fetchDepartment();
    }
  }, [deptId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    try {
      setSubmitting(true);
      await feedbackService.create({
        department: deptId,
        building: department.building,
        rating,
        comment,
        visitor: visitor || "Anonymous",
      });

      toast.success("Thank you for your feedback!");
      setSubmitted(true);
      setTimeout(() => navigate(`/department/${deptId}`), 2000);
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to submit feedback");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FiLoader className="animate-spin text-4xl text-emerald-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Department Not Found
          </h2>
          <Link
            to="/departments"
            className="text-emerald-600 font-medium hover:underline"
          >
            ← Back to Departments
          </Link>
        </div>
      </div>
    );
  }

  // Building color
  const buildingColor = department.building === "A" ? "emerald" : "blue";
  const buildingName =
    department.building === "A" ? "Building A" : "Building B";

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <Toaster position="top-center" />

      <div className="container mx-auto px-4 max-w-3xl">
        {/* Back Button */}
        <Link
          to={`/department/${deptId}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 group"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition" />
          <span>Back to Department</span>
        </Link>

        {!submitted ? (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header with Building Color */}
            <div className={`h-2 bg-${buildingColor}-500`}></div>

            <div className="p-8">
              {/* Department Info */}
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 bg-${buildingColor}-100 rounded-2xl flex items-center justify-center text-${buildingColor}-600 text-3xl font-bold`}
                  >
                    {department.icon || "🏢"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-bold text-${buildingColor}-600 bg-${buildingColor}-50 px-3 py-1 rounded-full`}
                      >
                        {buildingName}
                      </span>
                      <span className="text-xs text-gray-400">
                        Floor {department.floor}
                      </span>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {department.name.en}
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                      Room {department.room}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-amber-500">
                    {department.rating?.toFixed(1) || "4.8"}
                  </div>
                  <div className="text-yellow-400 text-sm">★★★★★</div>
                </div>
              </div>

              {/* Visitor Name (Optional) */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name (optional)
                </label>
                <input
                  type="text"
                  value={visitor}
                  onChange={(e) => setVisitor(e.target.value)}
                  placeholder="Enter your name or leave anonymous"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              {/* Rating Section */}
              <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Rate Your Experience
                </h2>
                <p className="text-gray-500 mb-4">
                  Your feedback helps us improve
                </p>

                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      className="focus:outline-none transition transform hover:scale-110"
                      disabled={submitting}
                    >
                      <FiStar
                        size={40}
                        className={`${
                          star <= (hover || rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment Section */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Comment (optional)
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Tell us about your experience..."
                  disabled={submitting}
                />
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <FiClock className="mx-auto text-gray-400 mb-1" />
                  <div className="text-xs text-gray-500">Visit Duration</div>
                  <div className="font-semibold text-gray-800">
                    {department.walkingTime}
                  </div>
                </div>
                <div className="text-center border-x border-gray-200">
                  <FiMapPin className="mx-auto text-gray-400 mb-1" />
                  <div className="text-xs text-gray-500">Location</div>
                  <div className="font-semibold text-gray-800">
                    {buildingName}
                  </div>
                </div>
                <div className="text-center">
                  <FiAward className="mx-auto text-gray-400 mb-1" />
                  <div className="text-xs text-gray-500">Current Rating</div>
                  <div className="font-semibold text-amber-500">
                    {department.rating?.toFixed(1) || "4.8"} ★
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-700 hover:to-emerald-800 transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <FiLoader className="animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <FiSend /> Submit Feedback
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Success Message */
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiCheckCircle className="text-4xl text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Thank You!
            </h2>
            <p className="text-gray-500 mb-6">
              Your feedback has been submitted successfully.
            </p>
            <div className="flex items-center justify-center gap-2 text-yellow-400 text-2xl mb-6">
              {"★".repeat(rating)}
              {"☆".repeat(5 - rating)}
            </div>
            <Link
              to={`/department/${deptId}`}
              className="inline-block bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition"
            >
              Return to Department
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feedback;
