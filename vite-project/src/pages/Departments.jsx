import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { departmentService } from "../services/departmentService";
import {
  FiSearch,
  FiArrowRight,
  FiStar,
  FiLoader,
  FiLayers,
  FiChevronDown,
  FiNavigation,
  FiMap,
} from "react-icons/fi";

const Departments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFloor, setSelectedFloor] = useState("all");
  const [selectedBuilding, setSelectedBuilding] = useState("all");
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const buildingParam = params.get("building");
    if (buildingParam) setSelectedBuilding(buildingParam);
  }, [location]);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true);
        const params = {};
        if (selectedBuilding !== "all") params.building = selectedBuilding;
        const data = await departmentService.getAll(params);
        setDepartments(data);
      } catch (err) {
        console.error("Sync Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDepartments();
  }, [selectedBuilding]);

  const filteredDepartments = departments.filter((dept) => {
    const matchesSearch =
      searchTerm === "" ||
      dept.name.en.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFloor =
      selectedFloor === "all" || dept.floor.toString() === selectedFloor;
    // Added back the Building Filter Logic
    const matchesBuilding =
      selectedBuilding === "all" || dept.building === selectedBuilding;
    return matchesSearch && matchesFloor && matchesBuilding;
  });

  const floorAccents = {
    1: "from-rose-500 to-rose-600",
    2: "from-blue-500 to-indigo-600",
    3: "from-emerald-500 to-teal-600",
    4: "from-violet-500 to-purple-600",
    5: "from-amber-500 to-orange-600",
  };

  if (loading)
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <FiLoader className="animate-spin text-4xl text-emerald-500" />
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <div className="bg-[#0F172A] pt-20 pb-28 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg mb-4">
                <FiMap className="text-emerald-400 text-xs" />
                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.2em]">
                  Institutional Directory
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none">
                Explore <span className="text-emerald-500">Departments</span>
              </h1>
            </div>

            {/* UPDATED SEARCH BAR WITH BUILDING SELECTION */}
            <div className="flex flex-wrap gap-2 p-2 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl">
              <div className="relative min-w-[200px]">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0F172A] border border-slate-700 rounded-xl text-white font-bold text-xs outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              {/* FLOOR SELECTOR */}
              <select
                value={selectedFloor}
                onChange={(e) => setSelectedFloor(e.target.value)}
                className="pl-4 pr-10 py-3 bg-[#0F172A] border border-slate-700 rounded-xl text-white font-black uppercase text-[9px] tracking-widest outline-none cursor-pointer"
              >
                <option value="all">Floors</option>
                {[1, 2, 3, 4, 5].map((f) => (
                  <option key={f} value={f}>
                    F0{f}
                  </option>
                ))}
              </select>

              {/* BUILDING SELECTOR (ADDED BACK) */}
              <select
                value={selectedBuilding}
                onChange={(e) => setSelectedBuilding(e.target.value)}
                className="pl-4 pr-10 py-3 bg-[#0F172A] border border-slate-700 rounded-xl text-white font-black uppercase text-[9px] tracking-widest outline-none cursor-pointer"
              >
                <option value="all">All Buildings</option>
                <option value="A">Bldg A</option>
                <option value="B">Bldg B</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-10 pb-20 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredDepartments.map((dept) => (
            <Link
              key={dept.id}
              to={`/department/${dept.id}`}
              className="group bg-white rounded-[2.2rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:border-emerald-500/30 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={
                    dept.image ||
                    `https://images.unsplash.com/photo-1497366216548-37526070297c?w=600`
                  }
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={dept.name.en}
                />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex justify-between">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest text-white backdrop-blur-md border border-white/10 ${dept.building === "A" ? "bg-emerald-600/80" : "bg-blue-600/80"}`}
                  >
                    {dept.building}-{dept.room}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl bg-gradient-to-br ${floorAccents[dept.floor]} text-white flex items-center justify-center text-[10px] font-black shadow-lg`}
                  >
                    L{dept.floor}
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center mb-2.5">
                  <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 uppercase tracking-tighter">
                    Room: {dept.building}
                    {dept.room}
                  </span>
                </div>

                <h3 className="font-black text-slate-900 text-lg tracking-tighter leading-tight mb-2 group-hover:text-emerald-600 transition-colors line-clamp-1">
                  {dept.name.en}
                </h3>

                <p className="text-slate-500 text-[11px] mb-6 line-clamp-2 font-medium leading-relaxed">
                  {dept.description?.en ||
                    "Providing essential administrative and technological services."}
                </p>

                <div className="mt-auto">
                  <div className="flex items-center justify-between py-3 border-y border-slate-50">
                    <div className="flex items-center gap-2">
                      <FiNavigation size={12} className="text-emerald-500" />
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
                        {dept.walkingTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 rounded-lg border border-amber-100">
                      <FiStar className="text-amber-500 fill-current text-[8px]" />
                      <span className="text-[9px] font-black text-amber-700">
                        {dept.rating?.toFixed(1) || "4.8"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] group-hover:text-emerald-600 transition-colors">
                      View Details
                    </span>
                    <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center group-hover:bg-emerald-500 group-hover:translate-x-1 transition-all">
                      <FiArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Departments;
