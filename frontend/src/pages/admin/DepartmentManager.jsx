/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/immutability */
import React, { useState, useEffect } from "react";
import {
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiSave,
  FiX,
  FiSearch,
  FiDownload,
  FiRefreshCw,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiCopy,
  FiImage,
  FiUpload,
  FiLink,
  FiChevronDown,
  FiUser,
  FiMapPin,
  FiStar,
  FiFileText,
} from "react-icons/fi";
import { toast, Toaster } from "react-hot-toast";
// FIXED: Removed LanguageContext import here
import { departmentService } from "../../services/departmentService";

const DepartmentManager = () => {
  // FIXED: Removed useLanguage() call here
  const [deptList, setDeptList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [floorFilter, setFloorFilter] = useState("all");
  const [buildingFilter, setBuildingFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDept, setSelectedDept] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [imageTab, setImageTab] = useState("upload");
  const itemsPerPage = 5;

  const [newDepartment, setNewDepartment] = useState({
    name: { en: "", am: "", om: "" },
    floor: 1,
    room: "",
    building: "A",
    corridorSide: "",
    corridorOrder: 0,
    landmark: "",
    directions: { en: "", am: "", om: "" },
    description: { en: "", am: "", om: "" },
    services: { en: [], am: [], om: [] },
    walkingTime: "",
    icon: "🏢",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400",
    contact: "",
    email: "",
    head: "",
    headImage: "",
  });

  // Load departments from API
  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const data = await departmentService.getAll();
      console.log("Loaded departments:", data);
      setDeptList(data);
      setFilteredList(data);
    } catch (error) {
      console.error("Failed to load departments:", error);
      toast.error("Failed to load departments");
    } finally {
      setLoading(false);
    }
  };

  // Filter departments based on search, floor, and building
  useEffect(() => {
    let filtered = deptList;

    if (searchTerm) {
      filtered = filtered.filter(
        (dept) =>
          dept.name?.en?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dept.name?.am?.includes(searchTerm) ||
          dept.room?.includes(searchTerm),
      );
    }

    if (floorFilter !== "all") {
      filtered = filtered.filter(
        (dept) => dept.floor === parseInt(floorFilter),
      );
    }

    if (buildingFilter !== "all") {
      filtered = filtered.filter((dept) => dept.building === buildingFilter);
    }

    setFilteredList(filtered);
    setCurrentPage(1);
  }, [searchTerm, floorFilter, buildingFilter, deptList]);

  // Pagination
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);
  const paginatedDepts = filteredList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("File selected:", file.name);

      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }

      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file");
        return;
      }

      setImageFile(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setNewDepartment({
          ...newDepartment,
          image: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrl = (url) => {
    setImagePreview(url);
    setNewDepartment({
      ...newDepartment,
      image: url,
    });
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setNewDepartment({
      ...newDepartment,
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400",
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      try {
        await departmentService.delete(id);
        await loadDepartments();
        toast.success("Department deleted successfully");
      } catch (error) {
        toast.error(error.message || "Failed to delete department");
      }
    }
  };

  // EDIT FUNCTIONS - FIXED
  const handleEdit = (id) => {
    const dept = deptList.find((d) => d.id === id);
    setEditingId(id);
    setEditingData(JSON.parse(JSON.stringify(dept))); // Deep copy
  };

  const handleEditChange = (field, value) => {
    setEditingData({
      ...editingData,
      [field]: value,
    });
  };

  const handleEditNestedChange = (parent, field, value) => {
    setEditingData({
      ...editingData,
      [parent]: {
        ...editingData[parent],
        [field]: value,
      },
    });
  };

  const handleEditServicesChange = (value) => {
    setEditingData({
      ...editingData,
      services: {
        ...editingData.services,
        en: value.split(",").map((s) => s.trim()),
      },
    });
  };

  const handleSave = async (id) => {
    try {
      await departmentService.update(id, editingData);
      await loadDepartments();
      setEditingId(null);
      setEditingData(null);
      toast.success("Department updated successfully");
    } catch (error) {
      console.error("Update error:", error);
      toast.error(error.message || "Failed to update department");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingData(null);
  };

  const handleView = (dept) => {
    setSelectedDept(dept);
    setShowViewModal(true);
  };

  const handleDuplicate = async (dept) => {
    try {
      const { id, ...deptCopy } = dept;
      const newDept = {
        ...deptCopy,
        name: { ...dept.name, en: `${dept.name.en} (Copy)` },
      };
      await departmentService.create(newDept);
      await loadDepartments();
      toast.success("Department duplicated successfully");
    } catch (error) {
      toast.error(error.message || "Failed to duplicate department");
    }
  };

  const handleAddDepartment = async () => {
    if (
      !newDepartment.name?.en ||
      !newDepartment.room ||
      !newDepartment.directions?.en ||
      !newDepartment.description?.en ||
      !newDepartment.services?.en?.length
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setImageUploading(true);
      const departmentToAdd = { ...newDepartment };
      await departmentService.create(departmentToAdd);
      await loadDepartments();
      setShowAddModal(false);
      toast.success("Department added successfully!");

      setNewDepartment({
        name: { en: "", am: "", om: "" },
        floor: 1,
        room: "",
        building: "A",
        corridorSide: "",
        corridorOrder: 0,
        landmark: "",
        directions: { en: "", am: "", om: "" },
        description: { en: "", am: "", om: "" },
        services: { en: [], am: [], om: [] },
        walkingTime: "",
        icon: "🏢",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400",
        contact: "",
        email: "",
        head: "",
        headImage: "",
      });
      setImagePreview(null);
      setImageFile(null);
    } catch (error) {
      console.error("Add department error:", error);
      toast.error(error.message || "Failed to add department");
    } finally {
      setImageUploading(false);
    }
  };

  const floorColors = {
    1: { bg: "bg-emerald-100", text: "text-emerald-700" },
    2: { bg: "bg-blue-100", text: "text-blue-700" },
    3: { bg: "bg-purple-100", text: "text-purple-700" },
    4: { bg: "bg-amber-100", text: "text-amber-700" },
    5: { bg: "bg-rose-100", text: "text-rose-700" },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading departments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Department Management</h1>
            <p className="text-emerald-100">Manage all ministry departments</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={loadDepartments}
              className="px-4 py-2 bg-white/20 backdrop-blur rounded-xl hover:bg-white/30 transition"
            >
              <FiRefreshCw /> Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-2xl font-bold text-emerald-600">
            {deptList.length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-4">
          <p className="text-sm text-gray-600">Floor 1</p>
          <p className="text-2xl font-bold text-blue-600">
            {deptList.filter((d) => d.floor === 1).length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-4">
          <p className="text-sm text-gray-600">Floor 2</p>
          <p className="text-2xl font-bold text-purple-600">
            {deptList.filter((d) => d.floor === 2).length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-4">
          <p className="text-sm text-gray-600">Floor 3</p>
          <p className="text-2xl font-bold text-amber-600">
            {deptList.filter((d) => d.floor === 3).length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-4">
          <p className="text-sm text-gray-600">Floor 4-5</p>
          <p className="text-2xl font-bold text-rose-600">
            {deptList.filter((d) => d.floor > 3).length}
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <select
            value={floorFilter}
            onChange={(e) => setFloorFilter(e.target.value)}
            className="px-4 py-3 border rounded-xl"
          >
            <option value="all">All Floors</option>
            {[1, 2, 3, 4, 5].map((f) => (
              <option key={f} value={f}>
                Floor {f}
              </option>
            ))}
          </select>

          <select
            value={buildingFilter}
            onChange={(e) => setBuildingFilter(e.target.value)}
            className="px-4 py-3 border rounded-xl"
          >
            <option value="all">All Buildings</option>
            <option value="A">Building A 🏛️</option>
            <option value="B">Building B 🏢</option>
          </select>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700"
          >
            <FiPlus /> Add Department
          </button>
        </div>
      </div>

      {/* Departments Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Image
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Name (EN)
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Building
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Floor
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Room
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Walking
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedDepts.map((dept) => (
                <tr key={dept.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img
                      src={
                        dept.image ||
                        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100"
                      }
                      alt={dept.name?.en}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>

                  {/* Name Column with Edit Support */}
                  <td className="px-6 py-4">
                    {editingId === dept.id ? (
                      <div className="space-y-2 min-w-[200px]">
                        <input
                          type="text"
                          value={editingData?.name?.en || ""}
                          onChange={(e) =>
                            handleEditNestedChange("name", "en", e.target.value)
                          }
                          className="w-full px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                          placeholder="English name"
                        />
                        <input
                          type="text"
                          value={editingData?.name?.am || ""}
                          onChange={(e) =>
                            handleEditNestedChange("name", "am", e.target.value)
                          }
                          className="w-full px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                          placeholder="Amharic name"
                        />
                        <input
                          type="text"
                          value={editingData?.name?.om || ""}
                          onChange={(e) =>
                            handleEditNestedChange("name", "om", e.target.value)
                          }
                          className="w-full px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                          placeholder="Oromo name"
                        />
                      </div>
                    ) : (
                      <div>
                        <p className="font-semibold">{dept.name?.en}</p>
                        {dept.name?.am && (
                          <p className="text-xs text-gray-500">
                            {dept.name.am}
                          </p>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Building Column with Edit Support */}
                  <td className="px-6 py-4">
                    {editingId === dept.id ? (
                      <select
                        value={editingData?.building || "A"}
                        onChange={(e) =>
                          handleEditChange("building", e.target.value)
                        }
                        className="px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="A">A</option>
                        <option value="B">B</option>
                      </select>
                    ) : (
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          dept.building === "A"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {dept.building === "A" ? "🏛️ A" : "🏢 B"}
                      </span>
                    )}
                  </td>

                  {/* Floor Column with Edit Support */}
                  <td className="px-6 py-4">
                    {editingId === dept.id ? (
                      <select
                        value={editingData?.floor || 1}
                        onChange={(e) =>
                          handleEditChange("floor", parseInt(e.target.value))
                        }
                        className="px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                      >
                        {[1, 2, 3, 4, 5].map((f) => (
                          <option key={f} value={f}>
                            Floor {f}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${floorColors[dept.floor]?.bg}`}
                      >
                        Floor {dept.floor}
                      </span>
                    )}
                  </td>

                  {/* Room Column with Edit Support */}
                  <td className="px-6 py-4">
                    {editingId === dept.id ? (
                      <div className="space-y-2 min-w-[160px]">
                        <input
                          type="text"
                          value={editingData?.room || ""}
                          onChange={(e) =>
                            handleEditChange("room", e.target.value)
                          }
                          className="w-24 px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                          placeholder="Room"
                        />
                        <div className="flex gap-2">
                          <select
                            value={editingData?.corridorSide || ""}
                            onChange={(e) =>
                              handleEditChange("corridorSide", e.target.value)
                            }
                            className="px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                            title="Corridor side"
                          >
                            <option value="">Side</option>
                            <option value="left">Left</option>
                            <option value="right">Right</option>
                          </select>
                          <input
                            type="number"
                            min="0"
                            value={editingData?.corridorOrder ?? 0}
                            onChange={(e) =>
                              handleEditChange(
                                "corridorOrder",
                                parseInt(e.target.value || "0", 10),
                              )
                            }
                            className="w-16 px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                            placeholder="#"
                            title="Door order"
                          />
                        </div>
                        <input
                          type="text"
                          value={editingData?.landmark || ""}
                          onChange={(e) =>
                            handleEditChange("landmark", e.target.value)
                          }
                          className="w-full px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                          placeholder="Landmark"
                        />
                      </div>
                    ) : (
                      <span>{dept.room}</span>
                    )}
                  </td>

                  {/* Walking Time Column with Edit Support */}
                  <td className="px-6 py-4">
                    {editingId === dept.id ? (
                      <input
                        type="text"
                        value={editingData?.walkingTime || ""}
                        onChange={(e) =>
                          handleEditChange("walkingTime", e.target.value)
                        }
                        className="w-24 px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                        placeholder="e.g., 2 min"
                      />
                    ) : (
                      <span>{dept.walkingTime}</span>
                    )}
                  </td>

                  {/* Contact Column */}
                  <td className="px-6 py-4">
                    {editingId === dept.id ? (
                      <div className="space-y-2 min-w-[150px]">
                        <input
                          type="text"
                          value={editingData?.contact || ""}
                          onChange={(e) =>
                            handleEditChange("contact", e.target.value)
                          }
                          className="w-full px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                          placeholder="Phone"
                        />
                        <input
                          type="email"
                          value={editingData?.email || ""}
                          onChange={(e) =>
                            handleEditChange("email", e.target.value)
                          }
                          className="w-full px-2 py-1 border rounded text-sm focus:ring-2 focus:ring-emerald-500"
                          placeholder="Email"
                        />
                      </div>
                    ) : (
                      <div className="text-xs">
                        <div>{dept.contact}</div>
                        <div className="text-gray-400">{dept.email}</div>
                      </div>
                    )}
                  </td>

                  {/* Actions Column */}
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {editingId === dept.id ? (
                        <>
                          <button
                            onClick={() => handleSave(dept.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded"
                            title="Save"
                          >
                            <FiSave />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-2 text-gray-600 hover:bg-gray-50 rounded"
                            title="Cancel"
                          >
                            <FiX />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleView(dept)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            title="View"
                          >
                            <FiEye />
                          </button>
                          <button
                            onClick={() => handleEdit(dept.id)}
                            className="p-2 text-amber-600 hover:bg-amber-50 rounded"
                            title="Edit"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            onClick={() => handleDelete(dept.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded"
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls */}
      {filteredList.length > itemsPerPage && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-600">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredList.length)} of{" "}
            {filteredList.length} departments
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <FiChevronLeft /> Previous
            </button>
            <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              Next <FiChevronRight />
            </button>
          </div>
        </div>
      )}

      {/* PREMIUM ADD DEPARTMENT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Header with Ethiopian flag accent */}
            <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Add New Department</h2>
                  <p className="text-emerald-100 text-sm mt-1">
                    Fill in all required fields
                  </p>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <FiX size={24} />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 flex">
                <div className="flex-1 bg-[#078930]"></div>
                <div className="flex-1 bg-[#FCDD09]"></div>
                <div className="flex-1 bg-[#DA121A]"></div>
              </div>
            </div>

            <div className="p-8">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {/* Image Upload - Premium Card */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border-2 border-dashed border-gray-300 hover:border-emerald-400 transition-colors">
                  <label className="text-gray-700 font-semibold mb-4 flex items-center gap-2">
                    <FiImage className="text-emerald-600" /> Department Image
                  </label>

                  {imagePreview ? (
                    <div className="mb-4 text-center">
                      <div className="relative inline-block">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-32 h-32 object-cover rounded-xl mx-auto border-4 border-emerald-200 shadow-lg"
                        />
                        <button
                          type="button"
                          onClick={clearImage}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-lg"
                        >
                          <FiX size={16} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4 text-center">
                      <div className="w-24 h-24 bg-gray-200 rounded-xl mx-auto mb-3 flex items-center justify-center">
                        <FiImage className="text-4xl text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500">No image selected</p>
                    </div>
                  )}

                  {/* Image Tabs */}
                  <div className="flex gap-2 mb-4">
                    <button
                      type="button"
                      onClick={() => setImageTab("upload")}
                      className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition ${
                        imageTab === "upload"
                          ? "bg-emerald-600 text-white shadow-lg"
                          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <FiUpload /> Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageTab("url")}
                      className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition ${
                        imageTab === "url"
                          ? "bg-emerald-600 text-white shadow-lg"
                          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <FiLink /> URL
                    </button>
                  </div>

                  {imageTab === "upload" ? (
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        Max size: 5MB. Supported: JPG, PNG, GIF
                      </p>
                    </div>
                  ) : (
                    <input
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      value={newDepartment.image}
                      onChange={(e) => handleImageUrl(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    />
                  )}
                </div>

                {/* Name fields in 3 languages */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Name (English) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={newDepartment.name.en}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          name: { ...newDepartment.name, en: e.target.value },
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g., Innovation Directorate"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Name (Amharic)
                    </label>
                    <input
                      type="text"
                      value={newDepartment.name.am}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          name: { ...newDepartment.name, am: e.target.value },
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="አማርኛ ስም"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Name (Oromo)
                    </label>
                    <input
                      type="text"
                      value={newDepartment.name.om}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          name: { ...newDepartment.name, om: e.target.value },
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="Maqaa Oromoo"
                    />
                  </div>
                </div>

                {/* Building & Floor */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Building <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={newDepartment.building}
                        onChange={(e) =>
                          setNewDepartment({
                            ...newDepartment,
                            building: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 appearance-none bg-white"
                      >
                        <option value="A">Building A (Main) 🏛️</option>
                        <option value="B">Building B (Annex) 🏢</option>
                      </select>
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <FiChevronDown className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Floor <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={newDepartment.floor}
                        onChange={(e) =>
                          setNewDepartment({
                            ...newDepartment,
                            floor: parseInt(e.target.value),
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 appearance-none bg-white"
                      >
                        {[1, 2, 3, 4, 5].map((f) => (
                          <option key={f} value={f}>
                            Floor {f}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <FiChevronDown className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Room & Walking Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Room Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={newDepartment.room}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          room: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g., 210"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Walking Time
                    </label>
                    <input
                      type="text"
                      value={newDepartment.walkingTime}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          walkingTime: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g., 2 minutes"
                    />
                  </div>
                </div>

                {/* Corridor Location (left/right + order + landmark) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Corridor Side
                    </label>
                    <div className="relative">
                      <select
                        value={newDepartment.corridorSide}
                        onChange={(e) =>
                          setNewDepartment({
                            ...newDepartment,
                            corridorSide: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 appearance-none bg-white"
                      >
                        <option value="">Not set</option>
                        <option value="left">Left side</option>
                        <option value="right">Right side</option>
                      </select>
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <FiChevronDown className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Door Order
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={newDepartment.corridorOrder}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          corridorOrder: parseInt(e.target.value || "0", 10),
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g., 2"
                    />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-gray-700 font-medium mb-2">
                      Landmark
                    </label>
                    <input
                      type="text"
                      value={newDepartment.landmark}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          landmark: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g., near meeting room"
                    />
                  </div>
                </div>

                {/* Directions */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Directions (English) <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={newDepartment.directions.en}
                    onChange={(e) =>
                      setNewDepartment({
                        ...newDepartment,
                        directions: {
                          ...newDepartment.directions,
                          en: e.target.value,
                        },
                      })
                    }
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    placeholder="e.g., Take elevator to 2nd floor, turn right..."
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Description (English){" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={newDepartment.description.en}
                    onChange={(e) =>
                      setNewDepartment({
                        ...newDepartment,
                        description: {
                          ...newDepartment.description,
                          en: e.target.value,
                        },
                      })
                    }
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    placeholder="Describe the department's responsibilities..."
                  />
                </div>

                {/* Services */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Services (comma separated){" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newDepartment.services.en.join(", ")}
                    onChange={(e) =>
                      setNewDepartment({
                        ...newDepartment,
                        services: {
                          ...newDepartment.services,
                          en: e.target.value.split(",").map((s) => s.trim()),
                        },
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    placeholder="Startup support, Innovation grants, Tech incubation"
                  />
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Contact Number
                    </label>
                    <input
                      type="text"
                      value={newDepartment.contact}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          contact: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="+251 111 265737"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={newDepartment.email}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          email: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="dept@mint.gov.et"
                    />
                  </div>
                </div>

                {/* Head of Department */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Head of Department
                    </label>
                    <input
                      type="text"
                      value={newDepartment.head}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          head: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g., Dr. Belete Molla"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Head Image URL
                    </label>
                    <input
                      type="url"
                      value={newDepartment.headImage}
                      onChange={(e) =>
                        setNewDepartment({
                          ...newDepartment,
                          headImage: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                      placeholder="https://example.com/head-photo.jpg"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleAddDepartment}
                    disabled={imageUploading}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition font-medium shadow-lg disabled:opacity-50 flex items-center gap-2"
                  >
                    {imageUploading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Adding...
                      </>
                    ) : (
                      "Add Department"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* PREMIUM VIEW MODAL */}
      {showViewModal && selectedDept && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Header with Ethiopian flag accent */}
            <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">
                    {selectedDept.name?.en}
                  </h2>
                  <p className="text-emerald-100 text-sm mt-1">
                    Department Details
                  </p>
                </div>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <FiX size={24} />
                </button>
              </div>
              {/* Ethiopian flag colors accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 flex">
                <div className="flex-1 bg-[#078930]"></div>
                <div className="flex-1 bg-[#FCDD09]"></div>
                <div className="flex-1 bg-[#DA121A]"></div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Image and Basic Info */}
              <div className="flex items-start gap-6">
                <img
                  src={
                    selectedDept.image ||
                    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=200"
                  }
                  alt={selectedDept.name?.en}
                  className="w-24 h-24 rounded-xl object-cover border-4 border-emerald-100 shadow-lg"
                />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-bold ${
                        selectedDept.building === "A"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {selectedDept.building === "A"
                        ? "🏛️ Building A"
                        : "🏢 Building B"}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                      Floor {selectedDept.floor}
                    </span>
                  </div>
                  <p className="text-gray-600">Room {selectedDept.room}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {selectedDept.walkingTime}
                  </p>
                </div>
              </div>

              {/* Contact Info */}
              {(selectedDept.contact ||
                selectedDept.email ||
                selectedDept.head) && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <FiUser className="text-emerald-600" /> Contact Information
                  </h3>
                  <div className="space-y-2">
                    {selectedDept.head && (
                      <p>
                        <span className="font-medium">Head:</span>{" "}
                        {selectedDept.head}
                      </p>
                    )}
                    {selectedDept.contact && (
                      <p>
                        <span className="font-medium">Phone:</span>{" "}
                        {selectedDept.contact}
                      </p>
                    )}
                    {selectedDept.email && (
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        {selectedDept.email}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Description */}
              {selectedDept.description?.en && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <FiFileText className="text-emerald-600" /> Description
                  </h3>
                  <p className="text-gray-700">{selectedDept.description.en}</p>
                </div>
              )}

              {/* Directions */}
              {selectedDept.directions?.en && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <FiMapPin className="text-emerald-600" /> Directions
                  </h3>
                  <p className="text-gray-700">{selectedDept.directions.en}</p>
                </div>
              )}

              {/* Services */}
              {selectedDept.services?.en?.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <FiStar className="text-emerald-600" /> Services
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    {selectedDept.services.en.map((service, idx) => (
                      <li key={idx} className="text-gray-700">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ratings */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={
                          i < Math.round(selectedDept.rating || 4.8)
                            ? "fill-yellow-400"
                            : ""
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {selectedDept.rating?.toFixed(1) || "4.8"}
                  </span>
                </div>
                <span className="text-sm text-gray-500">
                  {selectedDept.reviewCount || 0} reviews
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartmentManager;
