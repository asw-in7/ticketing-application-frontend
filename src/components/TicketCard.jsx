import React, { useState } from 'react';

const TicketCard = ({ ticket, onStatusUpdate, onClick }) => {
  const [status, setStatus] = useState(ticket.status);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    onStatusUpdate(ticket.issueCode, newStatus);
  };

  return (
    <div
      onClick={onClick}
      className="bg-white shadow-md rounded p-4 border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
    >
      <h3 className="text-lg font-bold text-blue-600 mb-2">{ticket.issueCode}</h3>
      <p className="text-sm text-gray-600 mb-1">📅 {new Date(ticket.createdAt).toLocaleDateString()}</p>
      <p className="text-gray-700 mb-2">{ticket.description}</p>

      {/* Stop click propagation for dropdown to prevent triggering onClick */}
      <select
        value={status}
        onChange={handleStatusChange}
        onClick={(e) => e.stopPropagation()}
        className="mb-2 w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="Open">Open</option>
        <option value="Assigned">Assigned</option>
        <option value="Resolved">Resolved</option>
        <option value="Closed">Closed</option>
      </select>

      <span
        className={`text-sm px-2 py-1 rounded-full bg-opacity-20 ${
          ticket.priority === 'Critical'
            ? 'text-red-800 bg-red-300'
            : ticket.priority === 'High'
            ? 'text-orange-700 bg-orange-300'
            : ticket.priority === 'Medium'
            ? 'text-yellow-700 bg-yellow-300'
            : 'text-green-700 bg-green-300'
        }`}
      >
        {ticket.priority} Priority
      </span>
    </div>
  );
};

export default TicketCard;
