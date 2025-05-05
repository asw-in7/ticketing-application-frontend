import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig'; // Use your custom Axios instance if you have one
import TicketCard from '../components/TicketCard';

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await axios.get('/ticket/list');
        setTickets(response.data);
      } catch (error) {
        console.error('Failed to fetch tickets:', error);
      }
    };

    fetchTickets();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">🎫 All Tickets</h2>

      {tickets.length === 0 ? (
        <p className="text-gray-500">No tickets found.</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {tickets.map((ticket) => (
            <TicketCard key={ticket._id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
