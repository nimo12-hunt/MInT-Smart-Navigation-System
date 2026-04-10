import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { departmentService } from "../services/departmentService";
import {
  FiArrowLeft,
  FiMapPin,
  FiClock,
  FiPhone,
  FiMail,
  FiStar,
  FiNavigation,
  FiUser,
  FiList,
  FiArrowRight,
  FiAward,
  FiTrendingUp,
  FiLoader,
} from "react-icons/fi";

const DepartmentDetail = () => {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const [buildingStats, setBuildingStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [deptData, statsData] = await Promise.all([
          departmentService.getById(id),
          departmentService.getBuildingStats(),
        ]);
        setDepartment(deptData);
        setBuildingStats(statsData);
        setError(null);
      } catch (err) {
        setError("Failed to load department details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  // Generate room code (e.g., A01, B02, C03) based on floor and room
  const getRoomCode = (floor, room) => {
    const floorLetter = String.fromCharCode(64 + floor);
    const roomNumber = room.padStart(2, "0");
    return `${floorLetter}${roomNumber}`;
  };

  // Building info
  const buildingName =
    department?.building === "A" ? "Main Building" : "Annex Building";
  const buildingColor = department?.building === "A" ? "emerald" : "blue";

  // Get stats for this building
  const thisBuildingStats =
    department?.building === "A" ? buildingStats?.A : buildingStats?.B;

  // Fallback sample image for Minister's Office head when DB has no headImage yet.
  const resolvedHeadImage =
    department?.headImage ||
    (department?.head?.toLowerCase().includes("belete molla")
      ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
      : "");

  const corridorSideLabel =
    department?.corridorSide === "left"
      ? "Left side"
      : department?.corridorSide === "right"
        ? "Right side"
        : "";

  // Floor colors
  const floorColors = {
    1: "bg-red-100 text-red-700",
    2: "bg-blue-100 text-blue-700",
    3: "bg-green-100 text-green-700",
    4: "bg-purple-100 text-purple-700",
    5: "bg-orange-100 text-orange-700",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FiLoader className="animate-spin text-4xl text-emerald-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading department details...</p>
        </div>
      </div>
    );
  }

  if (error || !department) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Department Not Found
          </h2>
          <Link
            to="/departments"
            className="text-emerald-600 font-bold hover:underline text-lg"
          >
            ← Back to Departments
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-72 md:h-96 bg-gradient-to-r from-gray-900 to-gray-800 overflow-hidden">
        <img
          src={
            department.image ||
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200"
          }
          alt={department.name.en}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        {/* Back Button */}
        <Link
          to="/departments"
          className="absolute top-6 left-6 bg-white/10 backdrop-blur-md text-white px-5 py-2.5 rounded-lg hover:bg-white/20 transition-colors flex items-center gap-2 font-medium border border-white/20"
        >
          <FiArrowLeft className="text-lg" /> Back
        </Link>

        {/* Building Badge */}
        <div className="absolute top-6 right-6">
          <div
            className={`bg-${buildingColor}-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg flex items-center gap-2`}
          >
            <span>{department.building === "A" ? "🏛️" : "🏢"}</span>
            <span>{buildingName}</span>
          </div>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="container mx-auto">
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`px-3 py-1 rounded-full text-sm font-bold ${floorColors[department.floor] || "bg-gray-100 text-gray-700"}`}
              >
                Floor {department.floor}
              </span>
              <span className="text-white/80 text-sm flex items-center gap-1">
                <FiMapPin /> {getRoomCode(department.floor, department.room)}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              {department.name.en}
            </h1>
            <p className="text-lg text-white/80 max-w-2xl">
              {department.description.en}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {getRoomCode(department.floor, department.room)}
                </div>
                <div className="text-sm text-gray-500">Room Code</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {department.floor}
                </div>
                <div className="text-sm text-gray-500">Floor</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {department.walkingTime}
                </div>
                <div className="text-sm text-gray-500">Walking</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                <div className="text-2xl font-bold text-amber-500 mb-1">
                  {department.rating?.toFixed(1) || "4.8"}
                </div>
                <div className="text-sm text-gray-500">Rating</div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FiList className="text-emerald-600" /> About
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {department.description.en}
              </p>
            </div>

            {/* Directions */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FiNavigation className="text-emerald-600" /> Directions
              </h2>
              <div className="space-y-4">
                <p className="text-gray-700 text-lg">
                  {department.directions.en}
                </p>

                {/* Direction Steps */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3">Quick Guide:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                        1
                      </span>
                      <span className="text-gray-700">
                        Take elevator to floor {department.floor}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                        2
                      </span>
                      <span className="text-gray-700">
                        Exit elevator and{" "}
                        {department.corridorSide
                          ? `go to the ${department.corridorSide} (${corridorSideLabel})`
                          : `turn ${department.floor % 2 === 0 ? "right" : "left"}`}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                        3
                      </span>
                      <span className="text-gray-700">
                        Room {department.room}{" "}
                        {department.corridorOrder > 0
                          ? `is door #${department.corridorOrder} on the corridor`
                          : `is ${
                              department.floor === 1
                                ? "straight ahead"
                                : "on your right"
                            }`}
                      </span>
                    </li>
                    {department.landmark && (
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          4
                        </span>
                        <span className="text-gray-700">
                          Landmark:{" "}
                          <span className="font-semibold">
                            {department.landmark}
                          </span>
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FiStar className="text-emerald-600" /> Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {department.services.en?.map((service, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Actions */}
          <div className="space-y-6">
            {/* Building Info Card */}
            <div
              className={`bg-gradient-to-br from-${buildingColor}-50 to-white rounded-xl shadow-sm p-6 border border-${buildingColor}-200`}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FiMapPin className={`text-${buildingColor}-600`} /> Building
                Information
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
                  <div
                    className={`w-10 h-10 bg-${buildingColor}-100 rounded-lg flex items-center justify-center text-${buildingColor}-600 text-xl`}
                  >
                    {department.building === "A" ? "🏛️" : "🏢"}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {buildingName}
                    </div>
                    <div className="text-xs text-gray-500">
                      {thisBuildingStats
                        ? `${thisBuildingStats.depts} departments • ${thisBuildingStats.floors} floors`
                        : department.building === "A"
                          ? "6 departments • 3 floors"
                          : "4 departments • 2 floors"}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <span className="text-gray-600">Floor</span>
                  <span className="font-bold text-gray-900">
                    {department.floor}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <span className="text-gray-600">Room</span>
                  <span className="font-bold text-gray-900">
                    {department.room}
                  </span>
                </div>
                {(department.corridorSide ||
                  (department.corridorOrder || 0) > 0) && (
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                    <span className="text-gray-600">Corridor</span>
                    <span className="font-bold text-gray-900">
                      {department.corridorSide
                        ? `${department.corridorSide === "left" ? "Left" : "Right"}`
                        : "—"}
                      {(department.corridorOrder || 0) > 0
                        ? ` • Door ${department.corridorOrder}`
                        : ""}
                    </span>
                  </div>
                )}
                {department.landmark && (
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                    <span className="text-gray-600">Landmark</span>
                    <span className="font-semibold text-gray-900">
                      {department.landmark}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <span className="text-gray-600">Room Code</span>
                  <span className="font-bold text-gray-900">
                    {getRoomCode(department.floor, department.room)}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FiUser className="text-emerald-600" /> Contact
              </h2>

              {department.head && (
                <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  {resolvedHeadImage ? (
                    <img
                      src={resolvedHeadImage}
                      alt={department.head}
                      className="w-14 h-14 rounded-xl object-cover border-2 border-emerald-200 shadow-md"
                    />
                  ) : (
                    <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-md">
                      {department.head.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-gray-900 text-lg">
                      {department.head}
                    </div>
                    <div className="text-sm text-gray-500">
                      Head of Department
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {department.contact && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <FiPhone className="text-emerald-600 text-xl" />
                    <span className="font-medium text-gray-900">
                      {department.contact}
                    </span>
                  </div>
                )}
                {department.email && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <FiMail className="text-emerald-600 text-xl" />
                    <span className="font-medium text-gray-900">
                      {department.email}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Feedback Card */}
            <Link
              to={`/feedback/${department.id}`}
              className="block bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl shadow-lg p-6 text-white hover:shadow-xl transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiStar className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-xl">Rate Your Visit</h3>
                  <p className="text-emerald-100 text-sm">Help us improve</p>
                </div>
              </div>

              <p className="text-white/90 mb-4 text-lg">
                How was your experience with{" "}
                <span className="font-bold">{department.name.en}</span>?
              </p>

              {/* Quick Stats */}
              <div className="flex items-center justify-between mb-4 text-sm text-emerald-100">
                <span className="flex items-center gap-1">
                  <FiClock /> {department.walkingTime}
                </span>
                <span className="flex items-center gap-1">
                  <FiTrendingUp /> {department.reviewCount || 156} reviews
                </span>
              </div>

              {/* Rating Preview */}
              <div className="flex items-center justify-between group-hover:translate-x-2 transition-transform">
                <span className="font-bold text-lg">Leave Feedback →</span>
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-300">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FiStar key={star} className="fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-white">
                    {department.rating?.toFixed(1) || "4.8"}
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentDetail;
