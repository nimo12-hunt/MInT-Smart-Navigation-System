import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { departmentService } from "../services/departmentService";
import {
  FiSearch,
  FiMapPin,
  FiStar,
  FiHome,
  FiChevronDown,
  FiArrowRight,
  FiLoader,
} from "react-icons/fi";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showAllDepts, setShowAllDepts] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [buildingStats, setBuildingStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const searchRef = useRef(null);
  const deptDropdownRef = useRef(null);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [deptsData, statsData] = await Promise.all([
          departmentService.getAll(),
          departmentService.getBuildingStats(),
        ]);
        setDepartments(deptsData);
        setBuildingStats(statsData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter by building
  const buildingA = departments.filter((dept) => dept.building === "A");
  const buildingB = departments.filter((dept) => dept.building === "B");

  // Stats Logic
  const buildingAStats = buildingStats?.A || {
    depts: buildingA.length,
    floors: [...new Set(buildingA.map((d) => d.floor))].length,
    rating:
      buildingA.length > 0
        ? buildingA.reduce((acc, d) => acc + (d.rating || 4.8), 0) /
          buildingA.length
        : 4.8,
  };

  const buildingBStats = buildingStats?.B || {
    depts: buildingB.length,
    floors: [...new Set(buildingB.map((d) => d.floor))].length,
    rating:
      buildingB.length > 0
        ? buildingB.reduce((acc, d) => acc + (d.rating || 4.7), 0) /
          buildingB.length
        : 4.7,
  };

  const totalDepts = departments.length;
  const totalFloors = [...new Set(departments.map((d) => d.floor))].length;
  const avgRating =
    departments.length > 0
      ? (
          departments.reduce((acc, d) => acc + (d.rating || 4.8), 0) /
          departments.length
        ).toFixed(1)
      : "4.8";

  // YOUR ORIGINAL SEARCH LOGIC (Restored)
  const searchResults = departments
    .filter((dept) => {
      if (!searchQuery.trim()) return false;
      const query = searchQuery.toLowerCase();
      const nameMatch = dept.name.en?.toLowerCase().includes(query);
      const descMatch = dept.description.en?.toLowerCase().includes(query);
      return nameMatch || descMatch;
    })
    .slice(0, 6);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowResults(e.target.value.length > 0);
    if (showAllDepts) setShowAllDepts(false);
  };

  const handleResultClick = () => {
    setSearchQuery("");
    setShowResults(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
      if (
        deptDropdownRef.current &&
        !deptDropdownRef.current.contains(event.target)
      ) {
        setShowAllDepts(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <FiLoader className="animate-spin text-4xl text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Increased Z-Index to keep dropdowns on top */}
      <div className="bg-[#0B2A4A] text-white relative z-50">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center gap-1.5 mb-8">
              <div className="w-16 h-1.5 bg-[#078930] rounded-full"></div>
              <div className="w-16 h-1.5 bg-[#FCDD09] rounded-full"></div>
              <div className="w-16 h-1.5 bg-[#DA121A] rounded-full"></div>
            </div>

            <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-4">
              Welcome to MINT
            </h1>
            <p className="text-xl text-blue-200 font-light mb-12">
              Ministry of Innovation and Technology
            </p>

            {/* Search Section */}
            <div className="max-w-3xl mx-auto relative" ref={searchRef}>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search departments or services..."
                  className="w-full px-6 py-4 rounded-xl text-gray-800 bg-white border-0 focus:ring-2 focus:ring-[#078930] text-base"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#078930] text-white px-6 py-2 rounded-lg hover:bg-[#066b26] font-medium flex items-center gap-2">
                  <FiSearch />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>

              {/* Fixed Search Results - Added absolute positioning and high z-index */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-[100] max-h-96 overflow-y-auto">
                  {searchResults.map((dept) => (
                    <Link
                      key={dept.id}
                      to={`/department/${dept.id}`}
                      onClick={handleResultClick}
                      className="flex items-center gap-4 p-4 hover:bg-gray-50 border-b last:border-0 group"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                          src={
                            dept.image ||
                            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=200"
                          }
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 text-left text-gray-900">
                        <div className="font-medium">{dept.name.en}</div>
                        <div className="text-xs text-gray-500">
                          Floor {dept.floor} · Room {dept.room}
                        </div>
                      </div>
                      <FiArrowRight className="text-gray-400 group-hover:text-[#078930]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Access Dropdown */}
            <div
              className="mt-8 max-w-3xl mx-auto relative"
              ref={deptDropdownRef}
            >
              <button
                onClick={() => setShowAllDepts(!showAllDepts)}
                className="w-full bg-white/5 border border-white/10 text-white/90 px-6 py-4 rounded-xl hover:bg-white/10 flex items-center justify-between"
              >
                <span className="font-medium flex items-center gap-3">
                  <FiHome className="text-[#FCDD09]" /> Quick access - all
                  departments
                </span>
                <FiChevronDown
                  className={`transition-transform ${showAllDepts ? "rotate-180" : ""}`}
                />
              </button>

              {showAllDepts && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-[100] max-h-96 overflow-y-auto">
                  {departments.map((dept) => (
                    <Link
                      key={dept.id}
                      to={`/department/${dept.id}`}
                      onClick={() => setShowAllDepts(false)}
                      className="flex items-center gap-4 p-4 hover:bg-gray-50 border-b last:border-0 group text-gray-900"
                    >
                      <div className="font-medium flex-1 text-left">
                        {dept.name.en}
                      </div>
                      <div className="text-xs text-gray-400">
                        Floor {dept.floor}
                      </div>
                      <FiArrowRight className="text-gray-300" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Lower Z-Index so Hero dropdowns go OVER it */}
      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-full mb-6 shadow-lg">
              <span className="text-sm font-bold tracking-wide uppercase">
                MINT Campus Navigation
              </span>
            </div>
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">
              Navigate MINT in Seconds
            </h2>
            <p className="text-xl font-bold text-[#078930]">
              Where would you like to go?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {/* Building A */}
            <div className="bg-white rounded-2xl shadow-lg border-l-8 border-emerald-500 p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">
                    Building A
                  </h3>
                  <p className="text-gray-500">
                    Main Building • {buildingAStats.depts} Departments
                  </p>
                </div>
                <div className="text-emerald-600 text-2xl font-bold">
                  {Number(buildingAStats.rating).toFixed(1)} ★
                </div>
              </div>
              <div className="space-y-3 mb-6">
                {buildingA.slice(0, 3).map((dept) => {
                  return (
                    <Link
                      key={dept.id}
                      to={`/department/${dept.id}`}
                      className="flex justify-between p-3 bg-gray-50 rounded-xl hover:bg-emerald-50"
                    >
                      <span className="font-semibold text-gray-800">
                        {dept.name.en}
                      </span>
                      <span className="text-sm text-gray-500">
                        Floor {dept.floor}
                      </span>
                    </Link>
                  );
                })}
              </div>
              <Link
                to="/departments?building=A"
                className="block text-center bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700"
              >
                View Building A
              </Link>
            </div>

            {/* Building B */}
            <div className="bg-white rounded-2xl shadow-lg border-l-8 border-blue-500 p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">
                    Building B
                  </h3>
                  <p className="text-gray-500">
                    Annex Building • {buildingBStats.depts} Departments
                  </p>
                </div>
                <div className="text-blue-600 text-2xl font-bold">
                  {Number(buildingBStats.rating).toFixed(1)} ★
                </div>
              </div>
              <div className="space-y-3 mb-6">
                {buildingB.slice(0, 3).map((dept) => (
                  <Link
                    key={dept.id}
                    to={`/department/${dept.id}`}
                    className="flex justify-between p-3 bg-gray-50 rounded-xl hover:bg-blue-50"
                  >
                    <span className="font-semibold text-gray-800">
                      {dept.name.en}
                    </span>
                    <span className="text-sm text-gray-500">
                      Floor {dept.floor}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                to="/departments?building=B"
                className="block text-center bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700"
              >
                View Building B
              </Link>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center gap-8 bg-white rounded-xl shadow-md p-6 max-w-2xl mx-auto mb-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {totalDepts}
              </div>
              <div className="text-xs text-gray-500 uppercase">Departments</div>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {totalFloors}
              </div>
              <div className="text-xs text-gray-500 uppercase">
                Total Floors
              </div>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-500">
                {avgRating}
              </div>
              <div className="text-xs text-gray-500 uppercase">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
