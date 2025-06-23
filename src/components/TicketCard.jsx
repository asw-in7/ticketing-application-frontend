import React, { useState } from 'react';

const TicketCard = ({ ticket, onStatusUpdate, onClick }) => {
  const [status, setStatus] = useState(ticket.status || 'Open');
//   const [externalOrgName, setExternalOrgName] = useState('');

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    onStatusUpdate(ticket.issueCode, newStatus);
  };

  const priorityStyles = {
    Critical: 'text-red-700 bg-red-200',
    High: 'text-orange-700 bg-orange-200',
    Medium: 'text-yellow-700 bg-yellow-200',
    Low: 'text-green-700 bg-green-200',
  };

//   useEffect(() => {
//     const fetchExternalOrg = async () => {
//       try {
//         if (ticket.externalOrgId) {
//           const res = await axiosInstance.get(`/external-orgs/${ticket.externalOrgId}`);
//           setExternalOrgName(res.data.extName || 'Unknown Org');
//         } else if (ticket.externalOrganization?.extName) {
//           // fallback if object is already available
//           setExternalOrgName(ticket.externalOrganization.extName);
//         } else {
//           setExternalOrgName('Not linked');
//         }
//       } catch (error) {
//         console.error('Failed to fetch external organization:', error);
//         setExternalOrgName('Error fetching org');
//       }
//     };
//
//     fetchExternalOrg();
//   }, [ticket.externalOrgId, ticket.externalOrganization]);

  return (
    <div
      onClick={onClick}
      className="bg-white shadow-md rounded p-4 border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
    >
      <h3 className="text-lg font-bold text-blue-600 mb-2">🎫 {ticket.issueCode}</h3>

      <p className="text-sm text-gray-600 mb-1">
        📅 Created: {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'N/A'}
      </p>

      <p className="text-gray-800 font-medium mb-1">📝 Description:</p>
      <p className="text-gray-700 mb-2">{ticket.description}</p>

      <p className="text-gray-800 font-medium mb-1">👤 Assigned To:</p>
      <p className="text-gray-700 mb-2">{ticket.assignedTo?.fname || 'Unassigned'}</p>

      <p className="text-gray-800 font-medium mb-1">🏢 External Organization:</p>
      <p className="text-gray-700 mb-2">{ticket.externalOrganization?.extName || 'N/A'}</p>


      <p className="text-gray-800 font-medium mb-1">📌 Priority:</p>
      <span
        className={`inline-block text-sm px-3 py-1 rounded-full bg-opacity-20 mb-2 ${
          priorityStyles[ticket.priority] || 'text-gray-700 bg-gray-200'
        }`}
      >
        {ticket.priority || 'Low'}
      </span>

{/*       <p className="text-gray-800 font-medium mb-1">🔄 Status:</p> */}
{/*       <select */}
{/*         value={status} */}
{/*          onChange={handleStatusChange} */}
{/*         onClick={(e) => e.stopPropagation()} // Prevent onClick from bubbling */}
{/*         className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 autofill:bg-white autofill:text-gray-900" */}

{/*       > */}
{/*                 <option value="Saved">Saved</option> */}
{/*                 <option value="Assigned">Assigned</option> */}
{/*                 <option value="Resolved">Resolved</option> */}
{/*                 <option value="Cancelled">Cancelled</option> */}
{/*                 <option value="Sent Back">Sent Back</option> */}
{/*                 <option value="On Hold">On Hold</option> */}
{/*       </select> */}
            <p className="text-gray-800 font-medium mb-1">🔄 Status:</p>
            <p className="text-gray-700 mb-2">{ticket.status || 'N/A'}</p>
    </div>
  );
};

export default TicketCard;
