// import React, { useState } from 'react';
//
// const TicketCard = ({ ticket, onStatusUpdate, onClick }) => {
//   const [status, setStatus] = useState(ticket.status || 'Open');
//
//
//   const handleStatusChange = (e) => {
//     const newStatus = e.target.value;
//     setStatus(newStatus);
//     onStatusUpdate(ticket.issueCode, newStatus);
//   };
//
//   const priorityStyles = {
//     Critical: 'text-red-700 bg-red-200',
//     High: 'text-orange-700 bg-orange-200',
//     Medium: 'text-yellow-700 bg-yellow-200',
//     Low: 'text-green-700 bg-green-200',
//   };
//
//   return (
//     <div
//       onClick={onClick}
//       className="bg-white shadow-md rounded p-4 border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
//     >
//       <h3 className="text-lg font-bold text-blue-600 mb-2">🎫 {ticket.issueCode}</h3>
//
//       <p className="text-sm text-gray-600 mb-1">
//         📅 Created: {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'N/A'}
//       </p>
//
//       <p className="text-gray-800 font-medium mb-1">📝 Description:</p>
//       <p className="text-gray-700 mb-2">{ticket.description}</p>
//
//       <p className="text-gray-800 font-medium mb-1">👤 Assigned To:</p>
//       <p className="text-gray-700 mb-2">{ticket.assignedTo?.fname || 'Unassigned'}</p>
//
//       <p className="text-gray-800 font-medium mb-1">🏢 External Organization:</p>
//       <p className="text-gray-700 mb-2">{ticket.externalOrganization?.extName || 'N/A'}</p>
//
//
//       <p className="text-gray-800 font-medium mb-1">📌 Priority:</p>
//       <span
//         className={`inline-block text-sm px-3 py-1 rounded-full bg-opacity-20 mb-2 ${
//           priorityStyles[ticket.priority] || 'text-gray-700 bg-gray-200'
//         }`}
//       >
//         {ticket.priority || 'Low'}
//       </span>
//             <p className="text-gray-800 font-medium mb-1">🔄 Status:</p>
//             <p className="text-gray-700 mb-2">{ticket.status || 'N/A'}</p>
//     </div>
//   );
// };
//
// export default TicketCard;

// import React from 'react';
//
// const TicketCard = ({ ticket, onClick }) => {
//   const statusBackgrounds = {
//     SAVED: 'bg-gray-100',
//     ASSIGNED: 'bg-blue-100',
//     IN_PROGRESS: 'bg-yellow-100',
//     RESOLVED: 'bg-green-100',
//     CLOSED:'bg-indigo-100' ,
//     SENT_BACK: 'bg-red-100',
//     ON_HOLD: 'bg-orange-100',
//   };
//
//   return (
//     <div
//       onClick={onClick}
//       className={`w-full flex items-center justify-between px-4 py-3 rounded-lg shadow-sm border border-gray-300 hover:shadow-md transition cursor-pointer overflow-hidden ${statusBackgrounds[ticket.status] || 'bg-white'}`}
//     >
//       {/* Issue Code */}
//       <div className="min-w-[120px] font-bold text-blue-800 truncate ">
//         🎫 {ticket.issueCode}
//       </div>
//
// {/*       Priority */}
//       <div className="px-2 py-1 text-xs rounded bg-white text-gray-800 ">
//         {ticket.priority}
//       </div>
//
//       {/* Assigned To */}
//       <div className="text-sm text-gray-800 truncate min-w-[100px]">
//         👤 {ticket.assignedTo?.fname || 'Unassigned'}
//       </div>
//
//       {/* External Org */}
//       <div className="text-sm text-gray-800 truncate min-w-[140px]">
//         🏢 {ticket.externalOrganization?.extName || 'N/A'}
//       </div>
//
//       {/* Created Date */}
//       <div className="text-xs text-gray-600 min-w-[90px]">
//         📅 {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'N/A'}
//       </div>
//
//       {/* Description */}
//       <div className="text-sm text-gray-700 truncate flex-1 px-2">
//         📝 {ticket.description}
//       </div>
//     </div>
//   );
// };
//
// export default TicketCard;

import React from 'react';

const TicketCard = ({ ticket, onClick }) => {
  const statusBackgrounds = {
    SAVED: 'bg-gray-100',
    ASSIGNED: 'bg-blue-100',
    IN_PROGRESS: 'bg-yellow-100',
    RESOLVED: 'bg-green-100',
    CLOSED: 'bg-indigo-100',
    SENT_BACK: 'bg-red-100',
    ON_HOLD: 'bg-orange-100',
  };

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

{/*        */}{/* Priority */}
{/*             <div className="px-2 py-1 text-xs rounded bg-white text-gray-800 border border-gray-300 mr-4"> */}
{/*               {ticket.priority} */}
{/*             </div> */}

      {/* Description */}
{/*       <div className="text-sm text-gray-700 truncate flex-1"> */}
{/*         📝 {ticket.description} */}
{/*       </div> */}
    </div>
  );
};

export default TicketCard;



