import React, { useEffect, useState } from "react";
import axios from "../axiosConfig"; // your axios instance

const TicketHistory = ({ ticketId }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const userRole = localStorage.getItem("roleRoleName");

  useEffect(() => {
    if (ticketId) {
      setLoading(true);
      axios
        .get(`/ticket/history?ticketId=${ticketId}`)
        .then((res) => {
          setHistory(res.data);
        })
        .catch((err) => {
          console.error("Failed to fetch history", err);
        })
        .finally(() => setLoading(false));
    }
  }, [ticketId]);

  if (!ticketId) return <p className="text-gray-500">No ticket selected.</p>;

  return (
    <div className="space-y-4 mt-4">
      <h2 className="text-xl font-semibold">Ticket Change History</h2>
      {loading ? (
        <p className="text-gray-500">Loading history...</p>
      ) : history.length === 0 ? (
        <p className="text-sm text-gray-600">No changes logged for this ticket.</p>
      ) : (
        history.map((entry) => (
          <div
            key={entry.id}
            className="p-4 shadow-md border border-gray-200 rounded-lg"
          >
            <div className="text-sm text-gray-800">
              {entry.fieldName === "ticket" ? (
                <>
                  <span className="font-medium">{entry.updatedBy}</span>{" "}
                  <span className="text-green-700 font-semibold">
                    created this ticket
                  </span>
                </>
              ) : (
                <>
                  <span className="font-medium">{entry.updatedBy}</span> changed{" "}
                  <span className="text-blue-600 font-semibold">
                    {entry.fieldName}
                  </span>
                </>
              )}
            </div>

            {entry.fieldName !== "ticket" && (
              <div className="text-sm text-gray-700 mt-1">
                From:{" "}
                <span className="text-red-500">
                  {entry.oldValue || "N/A"}
                </span>{" "}
                → To:{" "}
                <span className="text-green-600">
                  {entry.newValue || "N/A"}
                </span>
              </div>
            )}

            <div className="text-xs text-gray-400 mt-1">
              {new Date(entry.updatedAt).toLocaleString()}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TicketHistory;
