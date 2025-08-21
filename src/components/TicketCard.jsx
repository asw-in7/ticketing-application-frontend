import React from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

const TicketCard = ({ ticket, onClick, onToggleStar }) => {
  const statusBackgrounds = {
    SAVED: 'bg-gray-500',
    ASSIGNED: 'bg-blue-300',
    IN_PROGRESS: 'bg-yellow-300',
    RESOLVED: 'bg-green-300',
    CLOSED: 'bg-white-200',
    SENT_BACK: 'bg-red-300',
    ON_HOLD: 'bg-orange-300',
  };

  const priorityColors = {
    LOW: 'bg-green-500',
    MEDIUM: 'bg-yellow-500',
    HIGH: 'bg-orange-500',
    CRITICAL: 'bg-red-500',
  };

  const priority = ticket.priority?.toUpperCase();

  return (
    <div
      onClick={onClick}
      className={`w-full flex flex-wrap md:flex-nowrap items-center justify-between px-4 py-3 rounded-lg shadow-sm border border-gray-300 hover:shadow-md transition cursor-pointer overflow-hidden ${statusBackgrounds[ticket.status] || 'bg-white'}`}
    >

    {/* Star Button */}
          <div className="ml-2">
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent card click
                onToggleStar(ticket.id);
              }}
              title={ticket.starred ? 'Unstar Ticket' : 'Star Ticket'}
              className="text-yellow-500 hover:text-yellow-600"
            >
              {ticket.starred ? <FaStar /> : <FaRegStar />}
            </button>
          </div>

      {/* Issue Code */}
      <div className="min-w-[120px] font-bold text-blue-800 truncate mr-4">
        📜 {ticket.issueCode}
      </div>

      {/* Status */}
      <div className="text-xs font-semibold uppercase tracking-wide px-2 py-1 rounded-full text-white bg-blue-700 mr-2">
        {ticket.status}
      </div>

      {/* Assigned To */}
      <div className="text-sm text-gray-800 truncate min-w-[120px] mr-4">
        👤 {ticket.assignedTo?.fname || 'Unassigned'}
      </div>

      {/* External Org */}
      <div className="text-sm text-gray-800 truncate min-w-[160px] mr-4">
        🏢 {ticket.externalOrganization?.extName || 'N/A'}
      </div>

      {/* Created Date */}
      <div className="text-xs text-gray-600 min-w-[90px] mr-4">
        📅 {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'N/A'}
      </div>

      {/* Priority */}
      <div className="flex items-center mr-4">
        <div
          className={`w-3 h-3 rounded-full ${priorityColors[priority] || 'bg-gray-400'}`}
          title={ticket.priority}
        />
      </div>


    </div>
  );
};

export default TicketCard;

