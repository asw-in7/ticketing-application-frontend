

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
      if (activeTab === 'all') {
        const res = await axiosInstance.get(`/ticket/page?page=${page}&size=${size}`);
        setTickets(res.data.content);
        setAllTickets(res.data.content);
        setTotalPages(res.data.totalPages);
      } else if (activeTab === 'mine') {
        const res = await axiosInstance.get(`/ticket/my-tickets?page=${page}&size=${size}`);
        setMyTickets(res.data.content);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      console.error('Failed to fetch tickets:', err);
    }
    };
    fetchTickets();
  }, [page, activeTab]);

  // const applyFilters = () => {
  //   let updated = [...tickets];

  //   if (inputFromDate && inputToDate) {
  //     const from = new Date(inputFromDate);
  //     const to = new Date(inputToDate);
  //     to.setHours(23, 59, 59, 999);
  //     updated = updated.filter(ticket => {
  //       const date = new Date(ticket.createdAt);
  //       return date >= from && date <= to;
  //     });
  //   }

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
    setAllTickets(updated);
  };

  // const clearFilters = () => {
  //   setInputFromDate('');
  //   setInputToDate('');
  //   setInputStatusFilter('');
  //   setInputSearchTerm('');
  //   setInputSortKey('');

  //   setFromDate('');
  //   setToDate('');
  //   setStatusFilter('');
  //   setSearchTerm('');
  //   setSortKey('');

  //   setAllTickets(tickets);
  // };

  const handleExport = async () => {
  try {
    const res = await axiosInstance.get('/ticket/page?page=0&size=10000');
    const allTickets = res.data.content;

    const headers = ['Issue Code', 'Description', 'Priority', 'Assigned To', 'Status', 'Created At'];
    const rows = allTickets.map(ticket => [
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
  } catch (err) {
    console.error('Failed to export tickets:', err);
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


export default Dashboard;
