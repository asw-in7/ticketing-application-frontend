// import React, { useEffect, useState, useRef } from 'react';
// import axios from '../axiosConfig';
// import TicketCard from '../components/TicketCard';
// import { useNavigate } from 'react-router-dom';
// import { FiCalendar, FiDownload } from 'react-icons/fi';
// import { axiosInstance } from '../axios';
//
// const Dashboard = () => {
//   const navigate = useNavigate();
//   const [tickets, setTickets] = useState([]);
//   const [filteredTickets, setFilteredTickets] = useState([]);
//   const [filterDate, setFilterDate] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [sortKey, setSortKey] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const dateInputRef = useRef(null);
//   const [fromDate, setFromDate] = useState('');
//   const [toDate, setToDate] = useState('');
//
//
//   // Fetch from local storage on first load
//   // useEffect(() => {
//   //   const storedTickets = JSON.parse(localStorage.getItem('tickets')) || [];
//   //   setTickets(storedTickets);
//   //   setFilteredTickets(storedTickets);
//   // }, []);
//
//   // Fetch from API
//   const fetchTickets = async () => {
//     try {
//       const response = await axiosInstance.get('/ticket/list');
//       setTickets(response.data);
//     } catch (error) {
//       console.error('Failed to fetch tickets:', error);
//     }
//   };
//
//   useEffect(() => {
//     fetchTickets();
//   }, []);
//
//   // Filtering, sorting, searching
//     useEffect(() => {
//       let updated = [...tickets];
//
// //       if (filterDate) {
// //         updated = updated.filter(ticket => {
// //           const ticketDate = new Date(ticket.createdAt);
// //           const filterDateObj = new Date(filterDate);
// //           return (
// //             ticketDate.getFullYear() === filterDateObj.getFullYear() &&
// //             ticketDate.getMonth() === filterDateObj.getMonth() &&
// //             ticketDate.getDate() === filterDateObj.getDate()
// //           );
// //         });
// //       }
//
//             if (fromDate && toDate) {
//               const from = new Date(fromDate);
//               const to = new Date(toDate);
//               to.setHours(23, 59, 59, 999); // include the full to-date
//
//               updated = updated.filter(ticket => {
//                 const ticketDate = new Date(ticket.createdAt);
//                 return ticketDate >= from && ticketDate <= to;
//               });
//             }
//
//
//
//       if (statusFilter) {
//         updated = updated.filter(ticket => ticket.status === statusFilter);
//       }
//
//       if (searchTerm) {
//         updated = updated.filter(ticket =>
//           ticket.issueCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           ticket.description.toLowerCase().includes(searchTerm.toLowerCase())
//         );
//       }
//
//       if (sortKey === 'priority') {
//         const priorityOrder = { Critical: 1, High: 2, Medium: 3, Low: 4 };
//         updated.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
//       } else if (sortKey === 'date') {
//         updated.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
//       }
//
//      setFilteredTickets(updated);
//     }, [tickets, filterDate, statusFilter, sortKey, searchTerm]);
//
//   const handleCardClick = (id) => {
//     navigate(`/ticket-form?issueId=${id}`);
//   };
//
//   const handleStatusUpdate = async (issueCode, newStatus) => {
//     try {
//       await axios.post('/ticket/update', { issueCode, status: newStatus });
//       fetchTickets();
//     } catch (error) {
//       console.error('Failed to update status:', error);
//       alert('Status update failed');
//     }
//   };
//
//   const exportToCSV = () => {
//     const headers = ['Issue Code', 'Description', 'Priority', 'Assigned To', 'Status', 'Created At'];
//     const rows = filteredTickets.map(ticket => [
//       ticket.issueCode,
//       ticket.description,
//       ticket.priority,
//       ticket.assignedTo,
//       ticket.status || 'N/A',
//       new Date(ticket.createdAt).toLocaleString()
//     ]);
//
//     let csv = 'data:text/csv;charset=utf-8,' + headers.join(',') + '\n';
//     rows.forEach(row => {
//       csv += row.map(val => `"${val}"`).join(',') + '\n';
//     });
//
//     const encodedUri = encodeURI(csv);
//     const link = document.createElement('a');
//     link.href = encodedUri;
//     link.download = 'tickets.csv';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };
//
//   const handleCalendarClick = () => {
//     dateInputRef.current?.showPicker();
//   };
//
//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
//         <div className="flex justify-between items-center mb-8">
//           <h2 className="text-2xl font-semibold text-blue-800">
//             <span className="bg-blue-100 p-2 rounded-lg mr-2">🎫</span>
//             All Tickets
//           </h2>
//           <button
//             onClick={exportToCSV}
//             className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
//           >
//             <FiDownload className="mr-2" />
//             Export CSV
//           </button>
//         </div>
//
//         {/* Filters Section */}
//         <div className="bg-blue-50 p-4 rounded-lg mb-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// {/*              */}{/* Date Filter */}
// {/*             <div> */}
// {/*               <label className="block text-sm font-medium text-blue-700 mb-1">Filter by Date</label> */}
// {/*               <div className="relative"> */}
// {/*                 <div */}
// {/*                   className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer" */}
// {/*                   onClick={handleCalendarClick} */}
// {/*                 > */}
// {/*                   <FiCalendar className="text-blue-500" /> */}
// {/*                 </div> */}
// {/*                 <input */}
// {/*                   type="date" */}
// {/*                   ref={dateInputRef} */}
// {/*                   value={filterDate} */}
// {/*                   onChange={(e) => setFilterDate(e.target.value)} */}
// {/*                   className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pl-10" */}
// {/*                 /> */}
// {/*               </div> */}
// {/*             </div> */}
//     {/* Date Range Filter */}
//             <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-blue-700 mb-1">From Date</label>
//                 <input
//                   type="date"
//                   value={fromDate}
//                   onChange={(e) => setFromDate(e.target.value)}
//                   className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-blue-700 mb-1">To Date</label>
//                 <input
//                   type="date"
//                   value={toDate}
//                   onChange={(e) => setToDate(e.target.value)}
//                   className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//                 />
//               </div>
//             </div>
//
//
//             {/* Status Filter */}
//             <div>
//               <label className="block text-sm font-medium text-blue-700 mb-1">Filter by Status</label>
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//               >
//                 <option value="">All Statuses</option>
//                 <option value="SAVED">Saved</option>
//                 <option value="ASSIGNED">Assigned</option>
//                 <option value="RESOLVED">Resolved</option>
//                 <option value="CLOSED">Closed</option>
//                 <option value="SENT_BACK">Sent Back</option>
//                 <option value="ON_HOLD">On Hold</option>
//               </select>
//             </div>
//
//             {/* Search */}
//             <div>
//               <label className="block text-sm font-medium text-blue-700 mb-1">Search Tickets</label>
//               <input
//                 type="text"
//                 placeholder="Issue code or description"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//               />
//             </div>
//           </div>
//
//           {/* Sort */}
//           <div className="mt-4 flex items-center">
//             <label className="mr-2 text-sm font-medium text-blue-700">Sort by:</label>
//             <select
//               value={sortKey}
//               onChange={(e) => setSortKey(e.target.value)}
//               className="border border-blue-200 bg-white px-3 py-1 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//             >
//               <option value="">Default</option>
//               <option value="priority">Priority</option>
//               <option value="date">Date</option>
//             </select>
//           </div>
//         </div>
//
//         {/* Tickets List */}
//         {filteredTickets.length === 0 ? (
//           <div className="bg-blue-50 rounded-lg p-8 text-center">
//             <p className="text-blue-700 font-medium">No tickets found matching your criteria.</p>
//             <p className="text-blue-500 text-sm mt-2">Try adjusting your filters or search term.</p>
//           </div>
//         ) : (
//           <div className="flex flex-col gap-4">
//
//             {filteredTickets.map(ticket => (
//               <TicketCard
//                 key={ticket.id || ticket._id}
//                 ticket={ticket}
//                 onClick={() => handleCardClick(ticket._id || ticket.id)}
//                 onStatusUpdate={handleStatusUpdate}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };
//
// export default Dashboard;
//
//
// import React, { useEffect, useState, useRef } from 'react';
// import axios from '../axiosConfig';
// import TicketCard from '../components/TicketCard';
// import { useNavigate } from 'react-router-dom';
// import { FiDownload } from 'react-icons/fi';
// import { axiosInstance } from '../axios';
//
// const Dashboard = () => {
//   const navigate = useNavigate();
//   const [tickets, setTickets] = useState([]);
//   const [filteredTickets, setFilteredTickets] = useState([]);
//   const [fromDate, setFromDate] = useState('');
//   const [toDate, setToDate] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortKey, setSortKey] = useState('');
//
//   const fetchTickets = async () => {
//     try {
//       const response = await axiosInstance.get('/ticket/list');
//       setTickets(response.data);
//     } catch (error) {
//       console.error('Failed to fetch tickets:', error);
//     }
//   };
//
//   useEffect(() => {
//     fetchTickets();
//   }, []);
//
//   useEffect(() => {
//     let updated = [...tickets];
//
//     // Date range filter
//     if (fromDate && toDate) {
//       const from = new Date(fromDate);
//       const to = new Date(toDate);
//       to.setHours(23, 59, 59, 999);
//       updated = updated.filter(ticket => {
//         const ticketDate = new Date(ticket.createdAt);
//         return ticketDate >= from && ticketDate <= to;
//       });
//     }
//
//     // Status filter
//     if (statusFilter) {
//       updated = updated.filter(ticket => ticket.status === statusFilter);
//     }
//
//     // Issue code or description search
//     if (searchTerm) {
//       updated = updated.filter(ticket =>
//         ticket.issueCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         ticket.description?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
//
//     // Sorting
//     if (sortKey === 'priority') {
//       const priorityOrder = { Critical: 1, High: 2, Medium: 3, Low: 4 };
//       updated.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
//     } else if (sortKey === 'date') {
//       updated.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
//     }
//
//     setFilteredTickets(updated);
//   }, [tickets, fromDate, toDate, statusFilter, searchTerm, sortKey]);
//
//   const handleCardClick = (id) => {
//     navigate(`/ticket-form?issueId=${id}`);
//   };
//
//   const handleStatusUpdate = async (issueCode, newStatus) => {
//     try {
//       await axios.post('/ticket/update', { issueCode, status: newStatus });
//       fetchTickets();
//     } catch (error) {
//       console.error('Failed to update status:', error);
//       alert('Status update failed');
//     }
//   };
//
//   const exportToCSV = () => {
//     const headers = ['Issue Code', 'Description', 'Priority', 'Assigned To', 'Status', 'Created At'];
//     const rows = filteredTickets.map(ticket => [
//       ticket.issueCode,
//       ticket.description,
//       ticket.priority,
//       ticket.assignedTo?.fname || 'Unassigned',
//       ticket.status || 'N/A',
//       new Date(ticket.createdAt).toLocaleString()
//     ]);
//
//     let csv = 'data:text/csv;charset=utf-8,' + headers.join(',') + '\n';
//     rows.forEach(row => {
//       csv += row.map(val => `"${val}"`).join(',') + '\n';
//     });
//
//     const encodedUri = encodeURI(csv);
//     const link = document.createElement('a');
//     link.href = encodedUri;
//     link.download = 'tickets.csv';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };
//
//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <h2 className="text-2xl font-semibold text-blue-800">
//             <span className="bg-blue-100 p-2 rounded-lg mr-2">🎫</span>
//             All Tickets
//           </h2>
//           <button
//             onClick={exportToCSV}
//             className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
//           >
//             <FiDownload className="mr-2" />
//             Export CSV
//           </button>
//         </div>
//
//         {/* Filters */}
//         <div className="bg-blue-50 p-4 rounded-lg mb-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//             <div>
//               <label className="block text-sm font-medium text-blue-700 mb-1">From Date</label>
//               <input
//                 type="date"
//                 value={fromDate}
//                 onChange={(e) => setFromDate(e.target.value)}
//                 className="w-full border border-blue-200 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-blue-700 mb-1">To Date</label>
//               <input
//                 type="date"
//                 value={toDate}
//                 onChange={(e) => setToDate(e.target.value)}
//                 className="w-full border border-blue-200 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-blue-700 mb-1">Status</label>
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="w-full border border-blue-200 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               >
//                 <option value="">All</option>
//                 <option value="SAVED">Saved</option>
//                 <option value="ASSIGNED">Assigned</option>
//                 <option value="RESOLVED">Resolved</option>
//                 <option value="CLOSED">Closed</option>
//                 <option value="SENT_BACK">Sent Back</option>
//                 <option value="ON_HOLD">On Hold</option>
//               </select>
//             </div>
//           </div>
//
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
//             <div>
//               <label className="block text-sm font-medium text-blue-700 mb-1">Search</label>
//               <input
//                 type="text"
//                 placeholder="Issue code or description"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full border border-blue-200 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-blue-700 mb-1">Sort by</label>
//               <select
//                 value={sortKey}
//                 onChange={(e) => setSortKey(e.target.value)}
//                 className="w-full border border-blue-200 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               >
//                 <option value="">Default</option>
//                 <option value="priority">Priority</option>
//                 <option value="date">Date</option>
//               </select>
//             </div>
//           </div>
//         </div>
//
//         {/* Tickets */}
//         {filteredTickets.length === 0 ? (
//           <div className="bg-blue-50 rounded-lg p-8 text-center">
//             <p className="text-blue-700 font-medium">No tickets found matching your criteria.</p>
//             <p className="text-blue-500 text-sm mt-2">Try adjusting your filters or search term.</p>
//           </div>
//         ) : (
//           <div className="flex flex-col gap-4">
//             {filteredTickets.map(ticket => (
//               <TicketCard
//                 key={ticket.id || ticket._id}
//                 ticket={ticket}
//                 onClick={() => handleCardClick(ticket._id || ticket.id)}
//                 onStatusUpdate={handleStatusUpdate}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };
//
// export default Dashboard;

import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig';
import TicketCard from '../components/TicketCard';
import { useNavigate } from 'react-router-dom';
import { FiDownload } from 'react-icons/fi';
import { axiosInstance } from '../axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);

  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState('');

  const [inputFromDate, setInputFromDate] = useState('');
  const [inputToDate, setInputToDate] = useState('');
  const [inputStatusFilter, setInputStatusFilter] = useState('');
  const [inputSearchTerm, setInputSearchTerm] = useState('');
  const [inputSortKey, setInputSortKey] = useState('');

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await axiosInstance.get('/ticket/list');
        setTickets(res.data);
        setFilteredTickets(res.data);
      } catch (err) {
        console.error('Failed to fetch tickets:', err);
      }
    };
    fetchTickets();
  }, []);

  const applyFilters = () => {
    let updated = [...tickets];

    if (inputFromDate && inputToDate) {
      const from = new Date(inputFromDate);
      const to = new Date(inputToDate);
      to.setHours(23, 59, 59, 999);
      updated = updated.filter(ticket => {
        const date = new Date(ticket.createdAt);
        return date >= from && date <= to;
      });
    }

    if (inputStatusFilter) {
      updated = updated.filter(ticket => ticket.status === inputStatusFilter);
    }

    if (inputSearchTerm) {
      updated = updated.filter(ticket =>
        ticket.issueCode?.toLowerCase().includes(inputSearchTerm.toLowerCase()) ||
        ticket.description?.toLowerCase().includes(inputSearchTerm.toLowerCase())
      );
    }

    if (inputSortKey === 'priority') {
      const priorityMap = { Critical: 1, High: 2, Medium: 3, Low: 4 };
      updated.sort((a, b) => priorityMap[a.priority] - priorityMap[b.priority]);
    } else if (inputSortKey === 'date') {
      updated.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFromDate(inputFromDate);
    setToDate(inputToDate);
    setStatusFilter(inputStatusFilter);
    setSearchTerm(inputSearchTerm);
    setSortKey(inputSortKey);
    setFilteredTickets(updated);
  };

  const clearFilters = () => {
    setInputFromDate('');
    setInputToDate('');
    setInputStatusFilter('');
    setInputSearchTerm('');
    setInputSortKey('');

    setFromDate('');
    setToDate('');
    setStatusFilter('');
    setSearchTerm('');
    setSortKey('');

    setFilteredTickets(tickets);
  };

  const handleExport = () => {
    const headers = ['Issue Code', 'Description', 'Priority', 'Assigned To', 'Status', 'Created At'];
    const rows = filteredTickets.map(ticket => [
      ticket.issueCode,
      ticket.description,
      ticket.priority,
      ticket.assignedTo?.fname || 'Unassigned',
      ticket.status || 'N/A',
      new Date(ticket.createdAt).toLocaleString()
    ]);
    const csv = [headers, ...rows].map(row => row.map(val => `"${val}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tickets.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-800 flex items-center">
            <span className="bg-blue-100 rounded-full px-2 py-1 mr-2">🎫</span>
            All Tickets
          </h2>
          <button
            onClick={handleExport}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FiDownload className="mr-2" />
            Export CSV
          </button>
        </div>

        {/* Filters */}
        <div className="bg-blue-50 p-4 rounded-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">From Date</label>
              <input
                type="date"
                value={inputFromDate}
                onChange={e => setInputFromDate(e.target.value)}
                className="w-full border border-blue-200 rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">To Date</label>
              <input
                type="date"
                value={inputToDate}
                onChange={e => setInputToDate(e.target.value)}
                className="w-full border border-blue-200 rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">Status</label>
              <select
                value={inputStatusFilter}
                onChange={e => setInputStatusFilter(e.target.value)}
                className="w-full border border-blue-200 rounded-lg px-3 py-2"
              >
                <option value="">All</option>
                <option value="SAVED">Saved</option>
                <option value="ASSIGNED">Assigned</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
                <option value="SENT_BACK">Sent Back</option>
                <option value="ON_HOLD">On Hold</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">Search</label>
              <input
                type="text"
                placeholder="Issue code or description"
                value={inputSearchTerm}
                onChange={e => setInputSearchTerm(e.target.value)}
                className="w-full border border-blue-200 rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">Sort by</label>
              <select
                value={inputSortKey}
                onChange={e => setInputSortKey(e.target.value)}
                className="w-full border border-blue-200 rounded-lg px-3 py-2"
              >
                <option value="">Default</option>
                <option value="priority">Priority</option>
                <option value="date">Date</option>
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button
                onClick={applyFilters}
                className="w-full bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition"
              >
                Search
              </button>
              <button
                onClick={clearFilters}
                className="w-full bg-gray-300 text-gray-800 rounded-lg px-4 py-2 hover:bg-gray-400 transition"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Tickets List */}
        {filteredTickets.length === 0 ? (
          <div className="bg-blue-100 text-center p-6 rounded-lg text-blue-700">
            No tickets found matching your filters.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredTickets.map(ticket => (
              <TicketCard
                key={ticket.id || ticket._id}
                ticket={ticket}
                onClick={() => navigate(`/ticket-form?issueId=${ticket.id || ticket._id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
