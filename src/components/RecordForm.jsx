import React, { useState } from "react";
import { axiosInstance } from "../axios";

const RecordForm = ({ onRecordSaved }) => {
  const [formData, setFormData] = useState({
    sno: "",
    description: "",
    remark: "",
    status: "ON_HOLD", // default value
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/records/create", formData);
      setFormData({
        sno: "",
        description: "",
        remark: "",
        status: "ON_HOLD",
      });
      if (onRecordSaved) onRecordSaved();
    } catch (error) {
      console.error("Error saving record:", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">📂 Add Record</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Serial Number */}
        <div>
          <label className="block mb-1 font-medium">S.No</label>
          <input
            type="text"
            name="sno"
            value={formData.sno}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-blue-300"
            placeholder="Enter serial number"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-medium">Issue Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-blue-300"
            rows="4"
            placeholder="Describe the issue"
            required
          ></textarea>
        </div>

        {/* Remark */}
        <div>
          <label className="block mb-1 font-medium">Remark</label>
          <textarea
            name="remark"
            value={formData.remark}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-blue-300"
            rows="2"
            placeholder="Enter remarks"
          ></textarea>
        </div>

        {/* Status Dropdown */}
        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-blue-300"
            required
          >
            <option value="ON_HOLD">On Hold</option>
            <option value="CLOSED">Closed</option>
            <option value="PENDING_FROM_ACADEMICS">Pending from Academics</option>
            <option value="PENDING_FROM_AFFILIATION">Pending from Affiliation</option>
            <option value="PENDING_FROM_EXAM_SECTION">Pending from Exam Section</option>
            <option value="PENDING_FROM_OSPYN">Pending from OSPYN</option>
            <option value="PENDING_FROM_KELTRON">Pending from Keltron</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Save Record
        </button>
      </form>
    </div>
  );
};

export default RecordForm;
