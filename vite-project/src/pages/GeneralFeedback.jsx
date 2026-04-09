import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaStar, FaPaperPlane, FaCheckCircle } from "react-icons/fa";
import { toast, Toaster } from "react-hot-toast";

const GeneralFeedback = () => {
  const navigate = useNavigate();

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [department, setDepartment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }
    toast.success("Thank you for your feedback!");
    setSubmitted(true);
    setTimeout(() => navigate("/"), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <Toaster position="top-center" />
      <div className="container mx-auto px-4 max-w-2xl">
        {!submitted ? (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Ethiopian flag accent */}
            <div className="h-2 flex">
              <div className="flex-1 bg-[#078930]"></div>
              <div className="flex-1 bg-[#FCDD09]"></div>
              <div className="flex-1 bg-[#DA121A]"></div>
            </div>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-block p-4 bg-[#078930]/10 rounded-full mb-4">
                  <FaStar className="text-4xl text-[#078930]" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Share Your Feedback
                </h1>
                <p className="text-gray-500 mt-2">
                  Help us improve your experience
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Department (optional) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department (optional)
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g., Innovation Directorate"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#078930] focus:border-transparent"
                  />
                </div>

                {/* Star Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Your Rating *
                  </label>
                  <div className="flex justify-center gap-3 text-3xl">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHover(star)}
                        onMouseLeave={() => setHover(0)}
                        className="focus:outline-none transition hover:scale-110"
                      >
                        <FaStar
                          className={`${
                            star <= (hover || rating)
                              ? "text-yellow-400"
                              : "text-gray-200"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Comment
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#078930] focus:border-transparent"
                    placeholder="Tell us about your experience..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#078930] text-white py-3 rounded-lg hover:bg-[#066b26] transition font-medium flex items-center justify-center gap-2"
                >
                  <FaPaperPlane /> Submit Feedback
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <FaCheckCircle className="text-6xl text-[#078930] mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Thank You!
            </h2>
            <p className="text-gray-500">Your feedback helps us improve.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneralFeedback;
