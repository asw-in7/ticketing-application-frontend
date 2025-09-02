import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { axiosInstance } from '../axios';
import TicketHistory from "../components/TicketHistory";
import Modal from '../components/Modal';


const TicketForm = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const issueId = queryParams.get('issueId');

  const [ticketData, setTicketData] = useState({
    issueCode: '',
    description: '',
    assignedTo: '',
    externalOrgId: '',
    priority: 'Medium',
    status: 'SAVED',
    remarks: [],
  });

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [users, setUsers] = useState([]);
  const [externalOrganizations, setExternalOrganizations] = useState([]);
  const [remarkText, setRemarkText] = useState('');
  const remarksEndRef = useRef(null);
  const historyRef = useRef(null);
  const isExternalUser = localStorage.getItem('isExternalUser') === 'true';

  const [formType, setFormType] = useState('TICKET');



  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axiosInstance.get('/users/list');
        setUsers(res.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    const fetchExternalOrgs = async () => {
      try {
        const res = await axiosInstance.get('/external-orgs/list');
        setExternalOrganizations(res.data);
      } catch (error) {
        console.error('Error fetching external orgs:', error);
      }
    };

    fetchUsers();
    fetchExternalOrgs();
  }, []);

  useEffect(() => {
    if (issueId) {
      const fetchTicket = async () => {
        try {
          const res = await axiosInstance.get(`/ticket/get?issueId=${issueId}`);
          if (res.data) {
            setTicketData({
  ...res.data,
  remarks: res.data.remarks || [],
  formType: res.data.formType || 'Ticket'
});
setFormType(res.data.formType || 'Ticket'); // Keep the state in sync

            setIsEditMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        } catch (error) {
          console.error('Failed to fetch ticket:', error);
          setErrorMsg('❌ Failed to load ticket data.');
        }
      };

      fetchTicket();
    }
  }, [issueId]);

  // useEffect(() => {
  //   if (!isEditMode) {
  // //     setTicketData(prev => {
  // //     if (!prev.issueCode) {
  // //     const now = new Date();
  // //     const day = String(now.getDate()).padStart(2, '0');
  // //     const month = String(now.getMonth() + 1).padStart(2, '0');
  // //     const todayKey = now.toDateString();

  // //     const counters = JSON.parse(localStorage.getItem('ticketCounters')) || {};
  // //     if (!counters[todayKey] || counters.lastDate !== todayKey) {
  // //       counters[todayKey] = 1;
  // //       counters.lastDate = todayKey;
  // //     } else {
  // //       counters[todayKey] += 1;
  // //     }

  // //     localStorage.setItem('ticketCounters', JSON.stringify(counters));
  // //     const code = `${day}${month}/${String(counters[todayKey]).padStart(2, '0')}-KTU`;

  // //     setTicketData(prev => ({
  // //       ...prev,
  // //       issueCode: code,
  // //       externalOrgId: prev.externalOrganization?.id || ''
  // //     }));
       
  // //   }
 
  // //    else {
  // //       // user already typed something → keep it
  // //       return prev;
  // //     }
  // //     });
  // // }

  // }, [isEditMode]);

  useEffect(() => {
    if (isEditMode && Array.isArray(ticketData.remarks) && ticketData.remarks.length > 0 && remarksEndRef.current) {
      remarksEndRef.current.scrollTop = remarksEndRef.current.scrollHeight;
    }
  }, [ticketData.remarks, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicketData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const remarks = isEditMode && remarkText.trim()
        ? [...ticketData.remarks, { remarkText: remarkText.trim() }]
        : ticketData.remarks;
const payload = {
  id: ticketData.id,
  issueCode: ticketData.issueCode,
  description: ticketData.description,
  priority: ticketData.priority,
  status: ticketData.status,
  createdAt: ticketData.createdAt,
  assignedTo: ticketData.assignedTo?.id || ticketData.assignedTo,
  externalOrgId: ticketData.externalOrgId,
  remarks,
  formType: formType || 'TICKET',  // Default value if null
};


      if (isEditMode) {
        await axiosInstance.post('/ticket/update', payload);
        setRemarkText('');
        setSuccessMsg('✅ Ticket updated successfully!');
        const res = await axiosInstance.get(`/ticket/get?issueId=${ticketData.id}`);
        setTicketData(res.data);
      } else {
        await axiosInstance.post('/ticket/add', payload);
        setSuccessMsg('✅ Ticket created successfully!');
        setTicketData({
          issueCode: '',
          description: '',
          priority: 'Medium',
          status: 'SAVED',
          assignedTo: '',
          externalOrgId: '',
          remarks: [],
        });
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Ticket save failed:', error);
      setErrorMsg(`❌ Ticket ${isEditMode ? 'update' : 'creation'} failed.`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white text-gray-900 rounded-lg shadow-lg mt-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold text-blue-700">
          {isEditMode ? '✏️ Edit Ticket' : '📝 Create a Form'}
        </h2>
        {isEditMode && !isExternalUser && (
          <button
            onClick={() => {
              setShowHistory(prev => {
                const updated = !prev;
                if (updated) {
                  setTimeout(() => {
                    historyRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
                return updated;
              });
            }}
            className="text-sm bg-gray-100 text-blue-700 border border-blue-600 px-4 py-1 rounded hover:bg-blue-600 hover:text-white transition"
          >
            {showHistory ? 'Hide History' : '📜 View History'}
          </button>
        )}
      </div>

      {successMsg && <p className="text-green-600 mb-4">{successMsg}</p>}
      {errorMsg && <p className="text-red-600 mb-4">{errorMsg}</p>}

      <form onSubmit={handleSubmit} className="space-y-6">{/* Form Type */}
<div>
  <label className="block text-sm font-medium">Form Type</label>
  
  <select
  name="formType"
  value={formType}
  onChange={(e) => setFormType(e.target.value)}
  className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <option value="TICKET">🎫 Ticket</option>
  <option value="FEATURE">✨ Feature</option>
</select>

</div>



        {/* Issue Code */}
        <div>
          <label className="block text-sm font-medium">Issue Code</label>
          <input
            type="text"
            name="issueCode"
            value={ticketData.issueCode}
            onChange={handleChange}
            disabled={isExternalUser}
            className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder=" Eg: Type Issue code in here (MMYY/0001)"

            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea
            name="description"
            value={ticketData.description}
            onChange={handleChange}
            rows="4"
            disabled={isExternalUser}
            className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Type your description here..."

            required
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium">Priority</label>
          <select
            name="priority"
            value={ticketData.priority}
            onChange={handleChange} className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isExternalUser}
           

          >
            <option value="Critical">🔴 Critical</option>
            <option value="High">🟠 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select
            name="status"
            value={ticketData.status}
            onChange={handleChange}
            className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

          >
             {!isExternalUser && <option value="SAVED">Saved</option>}
            {!isExternalUser && <option value="ASSIGNED">Assigned</option>}
            <option value="RESOLVED">Resolved</option>
            {!isExternalUser && <option value="CLOSED">Closed</option>}
            <option value="SENT_BACK">Sent Back</option>
            <option value="ON_HOLD">On Hold</option>
            {!isExternalUser && <option value="WAITING_FOR_APPROVAL">Waiting for Approval</option>}
            {isExternalUser && <option value="IN_PROGRESS">In Progress</option>}

          </select>
        </div>

        {/* Assigned To */}
        <div>
          <label className="block text-sm font-medium">Assign To</label>
          <select
            name="assignedTo"
            value={ticketData.assignedTo?.id || ticketData.assignedTo || ''}
            onChange={handleChange}
            disabled={isExternalUser}
            className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

          >
            <option value="">-- Select a User --</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>
                {user.fname} ({user.email})
              </option>
            ))}
          </select>
        </div>

        {/* External Organization */}
        <div>
          <label className="block text-sm font-medium">External Organization</label>
          <select
            name="externalOrgId"
            value={ticketData.externalOrgId || ticketData.externalOrganization?.id || ''}
            onChange={handleChange}
            disabled={isExternalUser}
            className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

          >
            <option value="">-- Select External Organization --</option>
            {externalOrganizations.map(org => (
              <option key={org.id} value={org.id}>
                {org.extName} ({org.extMail})
              </option>
            ))}
          </select>
        </div>

        {/* Remarks History */}
        {isEditMode && Array.isArray(ticketData.remarks) && ticketData.remarks.length > 0 && (
          <div>
            <label className="block text-sm font-medium mb-2">Remarks</label>
            <div
              ref={remarksEndRef}
              className="bg-gray-100 p-4 max-h-96 overflow-y-auto rounded shadow-inner space-y-2"
            >
              {ticketData.remarks.map((r, i) => {
                const isReply = r.reply;
                const alignLeft = isExternalUser ? !isReply : isReply;
                return (
                  <div key={i} className={`flex ${alignLeft ? 'justify-start' : 'justify-end'}`}>
                    <div className={`p-2 rounded ${alignLeft ? 'bg-white' : 'bg-blue-600 text-white'}`}>
                      <div className="font-semibold">{r.authorUsername}</div>
                      <div>{r.remarkText}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Add Remark */}
        {isEditMode && (
          <div>
            <label className="block text-sm font-medium mb-1">Add Remark</label>
            <textarea
              name="remarkText"
              value={remarkText}
              onChange={e => setRemarkText(e.target.value)}
              rows="3"
              className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

              placeholder="Type your remark here..."
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          {isEditMode ? '✏️ Update Ticket' : '➕ Submit Ticket'}
        </button>
      </form>

      <Modal isOpen={showHistory} onClose={() => setShowHistory(false)}>
        <h2 className="text-xl font-semibold text-blue-700 mb-4">📜 Ticket History</h2>
        <TicketHistory ticketId={ticketData.id} />
      </Modal>

    </div>
  );
};

export default TicketForm;

