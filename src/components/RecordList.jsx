import React, { useEffect, useState } from "react";
import { axiosInstance } from "../axios";

const RECORD_STATUS_OPTIONS = [
  "ON_HOLD",
  "CLOSED",
  "PENDING_FROM_ACADEMICS",
  "PENDING_FROM_AFFILIATION",
  "PENDING_FROM_EXAM_SECTION",
  "PENDING_FROM_OSPYN",
  "PENDING_FROM_KELTRON",
];

const RecordList = ({ refreshKey }) => {
  const [records, setRecords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    sno: "",
    description: "",
    remark: "",
    status: "ON_HOLD",
  });

  const fetchRecords = async () => {
    try {
      const res = await axiosInstance.get("/records/list-record");
      setRecords(res.data);
    } catch (err) {
      console.error("Error fetching records:", err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [refreshKey]);

  // handle edit form change
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  // start editing
  const startEditing = (record) => {
    setEditingId(record.id);
    setEditForm({
      sno: record.sno,
      description: record.description,
      remark: record.remark || "",
      status: record.status || "ON_HOLD",
    });
  };

  // save update
  const saveUpdate = async (id) => {
    try {
      await axiosInstance.put(`/records/update/${id}`, editForm);
      setEditingId(null);
      fetchRecords();
    } catch (err) {
      console.error("Error updating record:", err);
    }
  };

  // delete record
  const deleteRecord = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await axiosInstance.delete(`/records/delete/${id}`);
      fetchRecords();
    } catch (err) {
      console.error("Error deleting record:", err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">📋 Records List</h2>

      {records.length === 0 ? (
        <p className="text-gray-500 text-center">No records found.</p>
      ) : (
        <ul className="space-y-4">
          {records.map((record) => (
            <li
              key={record.id}
              className="flex justify-between items-start border p-3 rounded-lg shadow-sm"
            >
              {editingId === record.id ? (
                <div className="flex-1 space-y-2">
                  {/* S.No */}
                  <input
                    type="text"
                    name="sno"
                    value={editForm.sno}
                    onChange={handleEditChange}
                    className="w-full border px-2 py-1 rounded"
                  />
                  {/* Description */}
                  <textarea
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                    className="w-full border px-2 py-1 rounded"
                    rows="2"
                  />
                  {/* Remark */}
                  <textarea
                    name="remark"
                    value={editForm.remark}
                    onChange={handleEditChange}
                    className="w-full border px-2 py-1 rounded"
                    rows="2"
                    placeholder="Enter remark"
                  />
                  {/* Status dropdown */}
                  <select
                    name="status"
                    value={editForm.status}
                    onChange={handleEditChange}
                    className="w-full border px-2 py-1 rounded"
                  >
                    {RECORD_STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() => saveUpdate(record.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-400 text-white px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex-1">
                  <p className="font-bold">S_no: {record.sno}</p>
                  <p className="text-gray-700">Description: {record.description}</p>
                  {record.remark && (
                    <p className="text-gray-600 italic">💬 Remark: {record.remark}</p>
                  )}
                  <p className="text-sm text-gray-500">
                    Status: <span className="font-medium">{record.status.replace(/_/g, " ")}</span>
                  </p>
                  <div className="mt-2">
                    <button
                      onClick={() => startEditing(record)}
                      className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteRecord(record.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecordList;
