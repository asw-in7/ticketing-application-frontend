import React from 'react';

const TicketCard = ({ ticket, onClick }) => {
  const statusBackgrounds = {
    SAVED: 'bg-gray-500',
    ASSIGNED: 'bg-blue-300',
    IN_PROGRESS: 'bg-yellow-300',
    RESOLVED: 'bg-green-300',
    CLOSED: 'bg-white-200',
    SENT_BACK: 'bg-red-300',
    ON_HOLD: 'bg-orange-300',
  };

// Inside your component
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
      {/* Issue Code */}
      <div className="min-w-[120px] font-bold text-blue-800 truncate mr-4">
        🎫 {ticket.issueCode}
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
     className={`w-3 h-3 rounded-full ${priorityColors[ticket.priority?.toUpperCase()] || 'bg-gray-400'}`}
     title={ticket.priority}
   />
 </div>


      {/* Description */}
{/*       <div className="text-sm text-gray-700 truncate flex-1"> */}
{/*         📝 {ticket.description} */}
{/*       </div> */}
    </div>
  );
};

export default TicketCard;



