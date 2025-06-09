import React, { useEffect, useState, useRef } from 'react';
import axios from '../axiosConfig';
import TicketCard from '../components/TicketCard';
import { useNavigate } from 'react-router-dom';
import { FiCalendar, FiDownload } from 'react-icons/fi';
import { axiosInstance } from '../axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [filterDate, setFilterDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortKey, setSortKey] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const dateInputRef = useRef(null);

  // Fetch from local storage on first load
  // useEffect(() => {
  //   const storedTickets = JSON.parse(localStorage.getItem('tickets')) || [];
  //   setTickets(storedTickets);
  //   setFilteredTickets(storedTickets);
  // }, []);

  // Fetch from API
  const fetchTickets = async () => {
    try {
      const response = await axiosInstance.get('/ticket/list');
      setTickets(response.data);
    } catch (error) {
      console.error('Failed to fetch tickets:', error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Filtering, sorting, searching
    useEffect(() => {
      let updated = [...tickets];

      if (filterDate) {
        updated = updated.filter(ticket => {
          const ticketDate = new Date(ticket.createdAt);
          const filterDateObj = new Date(filterDate);
          return (
            ticketDate.getFullYear() === filterDateObj.getFullYear() &&
            ticketDate.getMonth() === filterDateObj.getMonth() &&
            ticketDate.getDate() === filterDateObj.getDate()
          );
        });
      }

      if (statusFilter) {
        updated = updated.filter(ticket => ticket.status === statusFilter);
      }

      if (searchTerm) {
        updated = updated.filter(ticket =>
          ticket.issueCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ticket.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      if (sortKey === 'priority') {
        const priorityOrder = { Critical: 1, High: 2, Medium: 3, Low: 4 };
        updated.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
      } else if (sortKey === 'date') {
        updated.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

     setFilteredTickets(updated);
    }, [tickets, filterDate, statusFilter, sortKey, searchTerm]);

  const handleCardClick = (id) => {
    navigate(`/ticket-form?issueId=${id}`);
  };

  const handleStatusUpdate = async (issueCode, newStatus) => {
    try {
      await axios.post('/ticket/update', { issueCode, status: newStatus });
      fetchTickets();
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Status update failed');
    }
  };

  const exportToCSV = () => {
    const headers = ['Issue Code', 'Description', 'Priority', 'Assigned To', 'Status', 'Created At'];
    const rows = filteredTickets.map(ticket => [
      ticket.issueCode,
      ticket.description,
      ticket.priority,
      ticket.assignedTo,
      ticket.status || 'N/A',
      new Date(ticket.createdAt).toLocaleString()
    ]);

    let csv = 'data:text/csv;charset=utf-8,' + headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.map(val => `"${val}"`).join(',') + '\n';
    });

    const encodedUri = encodeURI(csv);
    const link = document.createElement('a');
    link.href = encodedUri;
    link.download = 'tickets.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCalendarClick = () => {
    dateInputRef.current?.showPicker();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-blue-800">
            <span className="bg-blue-100 p-2 rounded-lg mr-2">🎫</span>
            All Tickets
          </h2>
          <button
            onClick={exportToCSV}
            className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <FiDownload className="mr-2" />
            Export CSV
          </button>
        </div>

        {/* Filters Section */}
        <div className="bg-blue-50 p-4 rounded-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Date Filter */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-1">Filter by Date</label>
              <div className="relative">
                <div
                  className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer"
                  onClick={handleCalendarClick}
                >
                  <FiCalendar className="text-blue-500" />
                </div>
                <input
                  type="date"
                  ref={dateInputRef}
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pl-10"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-1">Filter by Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              >
                <option value="">All Statuses</option>
                <option value="Saved">Saved</option>
                <option value="Assigned">Assigned</option>
                <option value="Resolved">Resolved</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Sent Back">Sent Back</option>
                <option value="On Hold">On Hold</option> 
              </select>
            </div>

            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-1">Search Tickets</label>
              <input
                type="text"
                placeholder="Issue code or description"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-blue-200 bg-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
          </div>

          {/* Sort */}
          <div className="mt-4 flex items-center">
            <label className="mr-2 text-sm font-medium text-blue-700">Sort by:</label>
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value)}
              className="border border-blue-200 bg-white px-3 py-1 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            >
              <option value="">Default</option>
              <option value="priority">Priority</option>
              <option value="date">Date</option>
            </select>
          </div>
        </div>

        {/* Tickets List */}
        {filteredTickets.length === 0 ? (
          <div className="bg-blue-50 rounded-lg p-8 text-center">
            <p className="text-blue-700 font-medium">No tickets found matching your criteria.</p>
            <p className="text-blue-500 text-sm mt-2">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredTickets.map(ticket => (
              <TicketCard
                key={ticket.id || ticket._id}
                ticket={ticket}
                onClick={() => handleCardClick(ticket._id || ticket.id)}
                onStatusUpdate={handleStatusUpdate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
