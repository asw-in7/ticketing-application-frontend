  import React, { useState, useEffect } from 'react';
  import { useLocation } from 'react-router-dom';
  import {axiosInstance} from '../axios'; // Your configured Axios

  const TicketForm = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const issueId = queryParams.get('issueId');

  const [ticketData, setTicketData] = useState({
    issueCode: '',
    description:'',
    assignedTo: ''  ,
    externalOrgId:'',
    priority: 'Medium',
    status:'Saved',
    remarks: [],

  });

    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [isEditMode, setIsEditMode] = useState(false);
    const isExternalUser = localStorage.getItem('isExternalUser') === 'true';

  const [users, setUsers] = useState([]);
  const [externalOrganizations, setExternalOrganizations] = useState([]);
   const [remarkText, setRemarkText] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axiosInstance.get('/users/list');
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    const fetchExternalOrgs = async() => {
        try{
            const response = await axiosInstance.get('/external-orgs/list');
            setExternalOrganizations(response.data);
            } catch(error) {
                console.error('Error fetching external orgs:', error);
                }
            };

    fetchUsers();
    fetchExternalOrgs();
  }, []);




    useEffect(() => {
      const fetchTicket = async () => {
        if (issueId) {
          try {
            const response = await axiosInstance.get(`/ticket/get?issueId=${issueId}`);
            if (response.data) {
//               debugger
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
  //   useEffect(() => {
  //   const fetchTicket = async () => {
  //     if (issueId) {
  //       try {
  //         const response = await axiosInstance.get(`/ticket/get?issueId=${issueId}`);
  //         if (response.data) {
  //           const fetchedData = response.data;
  //           setTicketData({
  //             ...fetchedData,
  //             assignedTo: fetchedData.assignedTo?.id || '' // safely extract ID
  //           });
  //           setIsEditMode(true);
  //         }
  //       } catch (error) {
  //         console.error('Failed to fetch ticket:', error);
  //         setErrorMsg('❌ Failed to load ticket data.');
  //       }
  //     }
  //   };

  //   fetchTicket();
  // }, [issueId]);


    // Generate and set the automatic issue code
    useEffect(() => {

      const generateIssueCode = () => {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const dateStr = `${day}${month}`;

        // Get or initialize daily counter
        const today = now.toDateString();
        const counters = JSON.parse(localStorage.getItem('ticketCounters')) || {};

        if (!counters[today] || counters.lastDate !== today) {
          counters[today] = 1;
          counters.lastDate = today;
        } else {
          counters[today] += 1;
        }

        localStorage.setItem('ticketCounters', JSON.stringify(counters));

        const counter = counters[today];
        return `${dateStr}/${String(counter).padStart(2, '0')}-KTU`;
      };

      setTicketData(prev => ({
        ...prev,
        issueCode: generateIssueCode(),externalOrgId: ticketData.externalOrganization?.id || ''
      }));

    }, []);

  const handleChange = (e) => {
    setTicketData({ ...ticketData, [e.target.name]: e.target.value });
  };

  const handleAddRemark = () => {
//       debugger
//       const userData = localStorage.getItem('user');
//         const currentUser = JSON.parse(userData);
      if (remarkText.trim()) {
        const newRemark = {
          remarkText,
//           authorId: currentUser.id,
//           ticketId: ticketData.id || null,

        };
        setTicketData(prev => ({
          ...prev,
          remarks: [...(prev.remarks || []), newRemark]
        }));
        setRemarkText('');
      }
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setSuccessMsg('');
      setErrorMsg('');

      try {
        if (isEditMode) {
//         debugger
//         ticketData.assignedTo=ticketData.assignedTo.id;
//           await axiosInstance.post('/ticket/update', ticketData); // Assuming ticketData includes issueCode
            const payload = {
              id: ticketData.id,
              issueCode: ticketData.issueCode,
              description: ticketData.description,
              priority: ticketData.priority,
              status: ticketData.status,
              createdAt: ticketData.createdAt,
              assignedTo: ticketData.assignedTo?.id || ticketData.assignedTo,
              externalOrgId: ticketData.externalOrgId,
              remarks: ticketData.remarks || []
            };

            await axiosInstance.post('/ticket/update', payload);
          setSuccessMsg('✅ Ticket updated successfully!');
        } else {
          await axiosInstance.post('/ticket/add', ticketData);
          setSuccessMsg('✅ Ticket created successfully!');
          setTicketData({
            issueCode: '',
            description: '',
            priority: 'Medium',
            status: 'Saved',
            assignedTo: '',
            externalOrgId:'',
            remarks: [],
          });
        }
        const existingTickets = JSON.parse(localStorage.getItem('tickets')) || [];
        const newTicket = {
          ...ticketData,
          id: Date.now(),
          // createdAt: new Date().toISOString(),
          status: 'Saved' // Adding default status
        };
        const updatedTickets = [newTicket, ...existingTickets];
        localStorage.setItem('tickets', JSON.stringify(updatedTickets));
        setSuccessMsg('✅ Ticket created successfully!');
        setTicketData({
          issueCode: '', // This will be regenerated by the useEffect
          description: '',
          priority: 'Medium',
          assignedTo: '',
          externalOrgId:'',
          remarks: [],
        });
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
          {/* Issue Code - Now read-only and auto-generated */}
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
            <p className="text-xs text-gray-500 mt-1">Automatically generated</p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Description</label>
            <textarea
              name="description"
              value={ticketData.description}
              onChange={handleChange}
              disabled={isExternalUser}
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
              value={ticketData.priority ?? ""}
              onChange={handleChange}
              disabled={isExternalUser}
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
              <option value="Saved">Saved</option>
                  <option value="Assigned">Assigned</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Sent Back">Sent Back</option>
                  <option value="On Hold">On Hold</option>
            </select>
          </div>

          {/* Assigned To */}
          <label className="block text-sm font-medium text-gray-700">Assign To</label>
  <select
    name="assignedTo"
    value={ticketData.assignedTo ?ticketData.assignedTo.id: ""} // ✅ Fallback to empty string if null or undefined
//     onChange={(e) => setTicketData({ ...ticketData, assignedTo: e.target.value })}
    onChange = {handleChange}
    disabled={isExternalUser}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="">-- Select a User --</option>
    {users.map((user) => (
      <option key={user.id} value={user.id}>
        {user.fname} ({user.email})
      </option>
    ))}
  </select>

    {/* External Organization Dropdown */}
    <div>
        <label className="block text-sm font-medium mb-1">External Organization</label>
            <select
              name="externalOrgId"
//               value={ticketData.externalOrganization ?ticketData.externalOrganization.id: ''}
              value={ticketData.externalOrgId || ticketData.externalOrganization?.id || ''}
              onChange={handleChange}
              disabled={isExternalUser}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select External Organization --</option>
              {externalOrganizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.extName} ({org.extMail})
                </option>
              ))}
            </select>

        </div>
        {/* Show Remark History in Edit Mode */}
{/*         {isEditMode && ticketData.remarks && ticketData.remarks.length > 0 && ( */}
{/*           <div className="mt-4"> */}
{/*             <label className="block text-sm font-medium text-gray-800 mb-1">Remarks History</label> */}
{/*             <ul className="list-disc list-inside text-gray-700 space-y-1 bg-gray-100 rounded p-3"> */}
{/*               {ticketData.remarks.map((r, index) => ( */}

{/*         <li key={index}> */}
{/*           <span className="font-semibold text-gray-900">{r.authorUsername}</span>: {r.remarkText} */}
{/*         </li> */}
{/*               ))} */}
{/*             </ul> */}
{/*           </div> */}
{/*         )} */}

{isEditMode && ticketData.remarks && ticketData.remarks.length > 0 && (
  <div className="mt-4">
    <label className="block text-sm font-medium text-gray-800 mb-2">Remarks History</label>
    <div className="flex flex-col gap-3 bg-gray-100 p-4 rounded shadow-inner max-h-96 overflow-y-auto">

      {ticketData.remarks.map((r, index) => {
        const isReply = r.reply; // backend-provided flag
//         const isExternal = JSON.parse(localStorage.getItem('user'))?.external;
        return (
          <div
            key={index}
//             className={`flex ${isReply  ? 'justify-start' : 'justify-end'}`}
            className={`flex ${isReply   ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg text-sm shadow ${
                isReply
                  ? 'bg-white text-gray-800'
                  : 'bg-blue-600 text-white'
              }`}
            >
              <div className="font-semibold mb-1">
                {r.authorUsername}
              </div>
              <div>{r.remarkText}</div>
              {/* Optional timestamp */}
              {/* <div className="text-xs text-gray-400 text-right mt-1">{new Date(r.createdAt).toLocaleString()}</div> */}
            </div>
          </div>
        );
      })}

    </div>
  </div>
)}



         {/* Add new remark - Only in edit mode */}
         {isEditMode && (
           <div>
             <label className="block text-sm font-medium">Add Remark</label>
             <textarea
               value={remarkText}
               onChange={(e) => setRemarkText(e.target.value)}
               rows="2"
               className="w-full px-4 py-2 border rounded"
               placeholder="Write a new remark..."
             />
             <button
               type="button"
               onClick={handleAddRemark}
               className="mt-2 px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700"
             >
               ➕ Add Remark
             </button>
           </div>
         )}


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