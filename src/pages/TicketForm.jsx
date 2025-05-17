import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from '../axiosConfig'; // Your configured Axios

const TicketForm = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const issueId = queryParams.get('issueId');

  const [ticketData, setTicketData] = useState({
    issueCode: '',
    description: '',
    priority: 'Medium',
    status: 'Open',
    assignedTo: '',
  });

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  

  useEffect(() => {
    const fetchTicket = async () => {
      if (issueId) {
        try {
          const response = await axios.get(`/ticket/get?issueId=${issueId}`);
          if (response.data) {
            setTicketData(response.data);
            setIsEditMode(true);
          }
        } catch (error) {
          console.error('Failed to fetch ticket:', error);
          setErrorMsg('❌ Failed to load ticket data.');
        }
      }
    };

    fetchTicket();
  }, [issueId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicketData({ ...ticketData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    try {
      if (isEditMode) {
        await axios.post('/ticket/update', ticketData); // Assuming ticketData includes issueCode
        setSuccessMsg('✅ Ticket updated successfully!');
      } else {
        await axios.post('/ticket/add', ticketData);
        setSuccessMsg('✅ Ticket created successfully!');
        setTicketData({
          issueCode: '',
          description: '',
          priority: 'Medium',
          status: 'Open',
          assignedTo: '',
        });
      }
    } catch (error) {
      console.error('Ticket save failed:', error);
      setErrorMsg(`❌ Ticket ${isEditMode ? 'update' : 'creation'} failed.`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white text-gray-900 rounded-lg shadow-lg mt-10">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b pb-2">
        {isEditMode ? '✏️ Edit Ticket' : '📝 Create a Ticket'}
      </h2>

      {successMsg && <p className="text-green-600 font-medium mb-4">{successMsg}</p>}
      {errorMsg && <p className="text-red-600 font-medium mb-4">{errorMsg}</p>}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Issue Code */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Issue Code</label>
          <input
            type="text"
            name="issueCode"
            value={ticketData.issueCode}
            onChange={handleChange}
            disabled={isEditMode} // prevent editing if in edit mode
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. 0425/01"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Description</label>
          <textarea
            name="description"
            value={ticketData.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Brief description of the issue"
            required
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Priority</label>
          <select
            name="priority"
            value={ticketData.priority}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Critical">🔴 Critical</option>
            <option value="High">🟠 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Status</label>
          <select
            name="status"
            value={ticketData.status}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Open">Open</option>
            <option value="Assigned">Assigned</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Assigned To */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Assign To</label>
          <input
            type="text"
            name="assignedTo"
            value={ticketData.assignedTo}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Developer name or email"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300"
        >
          {isEditMode ? '✏️ Update Ticket' : '➕ Submit Ticket'}
        </button>
      </form>
    </div>
  );
};

export default TicketForm;
