import React from 'react';

const TicketCard = ({ ticket }) => {
  return (
    <div className="bg-white shadow-md rounded p-4 border border-gray-200">
      <h3 className="text-lg font-bold text-blue-600 mb-2">{ticket.title}</h3>
      <p className="text-sm text-gray-600 mb-1">📅 {new Date(ticket.createdAt).toLocaleDateString()}</p>
      <p className="text-gray-700 mb-2">{ticket.description}</p>
      <p className="text-gray-700 mb-2">{ticket.status}</p>
      <span className={`text-sm px-2 py-1 rounded-full bg-opacity-20 ${
        ticket.priority === 'High'
          ? 'text-red-700 bg-red-200'
          : ticket.priority === 'Medium'
          ? 'text-yellow-700 bg-yellow-200'
          : 'text-green-700 bg-green-200'
      }`}>
        {ticket.priority} Priority
      </span>
    </div>
  );
};

export default TicketCard;
