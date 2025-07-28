

import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig';
import TicketCard from '../components/TicketCard';
import { useNavigate } from 'react-router-dom';
import { FiDownload } from 'react-icons/fi';
import { axiosInstance } from '../axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [allTickets, setAllTickets] = useState([]);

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

  const [activeTab, setActiveTab] = useState("all"); // 'all' or 'mine'
  const [myTickets, setMyTickets] = useState([]);
  const [page, setPage] = useState(0);  // backend pages start from 0
  const [totalPages, setTotalPages] = useState(0);
  const size = 10; // page size, match backend default
  



useEffect(() => {
  const fetchTickets = async () => {
    try {
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('size', size);
      if (statusFilter) params.append('status', statusFilter);
      if (fromDate) params.append('fromDate', `${fromDate}T00:00:00`);
      if (toDate) params.append('toDate', `${toDate}T23:59:59`);
      if (searchTerm) params.append('search', searchTerm);
      if (sortKey === 'priority') {
        params.append('sortBy', 'priority');
        params.append('isAsc', true); // ASC by priority
      } else if (sortKey === 'date') {
        params.append('sortBy', 'createdAt');
        params.append('isAsc', true); // ASC by date
      } else {
        params.append('sortBy', 'createdAt');
        params.append('isAsc', false); // default => DESC
      }


        if (activeTab === 'mine') {
            params.append('onlyMine', true);
          }

      const res = await axiosInstance.get(`/ticket/page?${params.toString()}`);
      const fetchedTickets = res.data.content;
      setTotalPages(res.data.totalPages);

      if (activeTab === 'all') {
        setAllTickets(fetchedTickets);
      } else {
        // Filter only tickets created by current user

        setMyTickets(fetchedTickets);

      }
    } catch (err) {
      console.error('❌ Failed to fetch tickets:', err);
    }
  };

  fetchTickets();
}, [page, activeTab, statusFilter, fromDate, toDate, searchTerm, sortKey]);



  const applyFilters = () => {
  setFromDate(inputFromDate);
  setToDate(inputToDate);
  setStatusFilter(inputStatusFilter);
  setSearchTerm(inputSearchTerm);
  setSortKey(inputSortKey);
  setPage(0); // reset to first page on filter change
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

    setAllTickets(tickets);
  };


//   const handleToggleStar = async (ticketId) => {
//     try {
//       axiosInstance.patch(`/ticket/toggle-star?issueId=${ticketId}`);
//       const updateStar = (tickets) =>
//         tickets.map(ticket =>
//           ticket.id === ticketId ? { ...ticket, starred: !ticket.starred } : ticket
//         );
//
//       if (activeTab === "mine") {
//         setMyTickets(prev => updateStar(prev));
//       } else {
//         setAllTickets(prev => updateStar(prev));
//       }
//     } catch (err) {
//       console.error("❌ Failed to toggle star:", err);
//     }
//   };
// const handleToggleStar = async (issueId) => {
//   if (!issueId || isNaN(issueId)) {
//     console.error('❌ Invalid issueId passed to toggle star:', issueId);
//     return;
//   }
//
//   try {
//     await axiosInstance.patch(`/ticket/toggle-star?issueId=${issueId}`);
//     setTickets((prev) =>
//       prev.map((t) =>
//         t.id === issueId ? { ...t, starred: !t.starred } : t
//       )
//     );
//   } catch (error) {
//     console.error('❌ Failed to toggle star', error);
//   }
// };
const handleToggleStar = async (issueId) => {
  if (!issueId || isNaN(issueId)) {
    console.error('❌ Invalid issueId passed to toggle star:', issueId);
    return;
  }

  try {
    await axiosInstance.patch(`/ticket/toggle-star?issueId=${issueId}`);

    const updateStar = (tickets) =>
      tickets.map((ticket) =>
        ticket.id === issueId ? { ...ticket, starred: !ticket.starred } : ticket
      );

    if (activeTab === "mine") {
      setMyTickets(prev => updateStar(prev));
    } else {
      setAllTickets(prev => updateStar(prev));
    }

  } catch (error) {
    console.error('❌ Failed to toggle star', error);
  }
};



      const handleExport = async () => {
        try {
          const params = new URLSearchParams();
          if (statusFilter) params.append('status', statusFilter);
          if (fromDate) params.append('fromDate', `${fromDate}T00:00:00`);
          if (toDate) params.append('toDate', `${toDate}T23:59:59`);
          if (searchTerm) params.append('search', searchTerm);
          if (activeTab === 'mine') params.append('onlyMine', true);


          if (sortKey === 'priority') {
                params.append('sortBy', 'priority');
                params.append('isAsc', true);
              } else if (sortKey === 'date') {
                params.append('sortBy', 'createdAt');
                params.append('isAsc', true); // You could toggle this if you want descending instead
              } else {
                params.append('sortBy', 'createdAt');
                params.append('isAsc', false); // Default sort
              }

          const response = await axiosInstance.get(`/ticket/export?${params.toString()}`, {
            responseType: 'blob', // important for binary files like Excel
          });

          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', 'tickets.xlsx'); // Excel file name
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (err) {
          console.error("❌ Failed to export Excel:", err);
          alert("Export failed");
        }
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
            Export Excel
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
                className="w-full border border-blue-200 rounded-lg px-3 py-2 bg-white text-black"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">To Date</label>
              <input
                type="date"
                value={inputToDate}
                onChange={e => setInputToDate(e.target.value)}
                className="w-full border border--200 rounded-lg px-3 py-2 bg-white text-black"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">Status</label>
              <select
                value={inputStatusFilter}
                onChange={e => setInputStatusFilter(e.target.value)}
                className="w-full border border-blue-200 rounded-lg px-3 py-2 bg-white text-black"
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
                className="w-full border border-blue-200 rounded-lg px-3 py-2 bg-white text-black"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-blue-700 mb-1 block">Sort by</label>
              <select
                value={inputSortKey}
                onChange={e => setInputSortKey(e.target.value)}
                className="w-full border border-blue-200 rounded-lg px-3 py-2 bg-white text-black"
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




        <div className="flex space-x-4 mb-4">
          <button
            onClick={() => { setActiveTab("all"); setPage(0); }}

            className={`px-4 py-2 rounded-lg ${activeTab === "all" ? "bg-blue-600 text-white" : "bg-gray-200 text-black"}`}
          >
            All Tickets
          </button>
          <button
            onClick={() => { setActiveTab("mine"); setPage(0); }}

            className={`px-4 py-2 rounded-lg ${activeTab === "mine" ? "bg-blue-600 text-white" : "bg-gray-200 text-black"}`}
          >
            My Tickets
          </button>
        </div>


        {/* Tickets List */}
        {allTickets.length === 0 ? (
          <div className="bg-blue-100 text-center p-6 rounded-lg text-blue-700">
            No tickets found matching your filters.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
{/*             {filteredTickets.map(ticket => ( */}
{/*               <TicketCard */}
{/*                 key={ticket.id || ticket._id} */}
{/*                 ticket={ticket} */}
{/*                 onClick={() => navigate(`/ticket-form?issueId=${ticket.id || ticket._id}`)} */}
{/*               /> */}
{/*             ))} */}


                {(activeTab === "all" ? allTickets : myTickets).map(ticket => (
                  <TicketCard
                    key={ticket.id || ticket._id}
                    ticket={ticket}
                    onClick={() => navigate(`/ticket-form?issueId=${ticket.id || ticket._id}`)}
                     onToggleStar={handleToggleStar}
                  />

                ))}

          </div>
          
        )}
        <div className="flex justify-center items-center gap-4 mt-4">
  <button
    disabled={page === 0}
    onClick={() => setPage(prev => prev - 1)}
    className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
  >
    Previous
  </button>

  <span>Page {page + 1} of {totalPages}</span>

  <button
    disabled={page >= totalPages - 1}
    onClick={() => setPage(prev => prev + 1)}
    className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
  >
    Next
  </button>
</div>

      </div>
    </div>
    
  );
};

export default Dashboard;
