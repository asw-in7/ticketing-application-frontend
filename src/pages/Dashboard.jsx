import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig'; // your axios setup
import TicketCard from '../components/TicketCard';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);

  const fetchTickets = async () => {
    try {
      const response = await axios.get('/ticket/list');
      setTickets(response.data);
    } catch (error) {
      console.error('Failed to fetch tickets:', error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleCardClick = (id) => {
    debugger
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

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">🎫 All Tickets</h2>
      {tickets.length === 0 ? (
        <p className="text-gray-500">No tickets found.</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {tickets.map((ticket) => (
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
  );
};

export default Dashboard;
