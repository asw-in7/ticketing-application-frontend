//   import React, { useState, useEffect, useRef } from 'react';
//   import { useLocation } from 'react-router-dom';
//   import {axiosInstance} from '../axios'; // Your configured Axios
//   import TicketHistory from "../components/TicketHistory";
//
//
//   const TicketForm = () => {
//     const location = useLocation();
//     const queryParams = new URLSearchParams(location.search);
//     const issueId = queryParams.get('issueId');
//
//   const [ticketData, setTicketData] = useState({
//     issueCode: '',
//     description:'',
//     assignedTo: ''  ,
//     externalOrgId:'',
//     priority: 'Medium',
//     status:'Saved',
//     remarks: [],
//
//   });
//
//     const [successMsg, setSuccessMsg] = useState('');
//     const [errorMsg, setErrorMsg] = useState('');
//     const [isEditMode, setIsEditMode] = useState(false);
//     const isExternalUser = localStorage.getItem('isExternalUser') === 'true';
//
//   const [users, setUsers] = useState([]);
//   const [externalOrganizations, setExternalOrganizations] = useState([]);
//    const [remarkText, setRemarkText] = useState('');
//    const remarksEndRef = useRef(null);
//
//
//
//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const response = await axiosInstance.get('/users/list');
//         setUsers(response.data);
//       } catch (error) {
//         console.error('Error fetching users:', error);
//       }
//     };
//     const fetchExternalOrgs = async() => {
//         try{
//             const response = await axiosInstance.get('/external-orgs/list');
//             setExternalOrganizations(response.data);
//             } catch(error) {
//                 console.error('Error fetching external orgs:', error);
//                 }
//             };
//
//     fetchUsers();
//     fetchExternalOrgs();
//   }, []);
//
//
// //   const scrollToBottom = () => {
// //      if (remarksEndRef.current) {
// //        remarksEndRef.current.scrollIntoView({ behavior: 'smooth' });
// //      }
// //    };
//
//
//     const fetchTicket = async () => {
//             if (issueId) {
//               try {
//                 const response = await axiosInstance.get(`/ticket/get?issueId=${issueId}`);
//                 if (response.data) {
//     //               debugger
//                   setTicketData(response.data);
//                   setIsEditMode(true);
//                     // ✅ Scroll to top of the page after ticket loads
//                           window.scrollTo({ top: 0, behavior: 'smooth' });
//
//                       }
//
//               } catch (error) {
//                 console.error('Failed to fetch ticket:', error);
//                 setErrorMsg('❌ Failed to load ticket data.');
//               }
//             }
//           };
//
//
//     useEffect(() => {
//       fetchTicket();
//     }, [issueId]);
//
//
// useEffect(() => {
//   if (isEditMode && ticketData.remarks.length > 0 && remarksEndRef.current) {
//     remarksEndRef.current.scrollTop = remarksEndRef.current.scrollHeight;
//   }
// }, [ticketData.remarks.length, isEditMode]);
//
//
//     // Generate and set the automatic issue code
//     useEffect(() => {
//
//       const generateIssueCode = () => {
//         const now = new Date();
//         const day = String(now.getDate()).padStart(2, '0');
//         const month = String(now.getMonth() + 1).padStart(2, '0');
//         const dateStr = `${day}${month}`;
//
//         // Get or initialize daily counter
//         const today = now.toDateString();
//         const counters = JSON.parse(localStorage.getItem('ticketCounters')) || {};
//
//         if (!counters[today] || counters.lastDate !== today) {
//           counters[today] = 1;
//           counters.lastDate = today;
//         } else {
//           counters[today] += 1;
//         }
//
//         localStorage.setItem('ticketCounters', JSON.stringify(counters));
//
//         const counter = counters[today];
//         return `${dateStr}/${String(counter).padStart(2, '0')}-KTU`;
//       };
//
//       setTicketData(prev => ({
//         ...prev,
//         issueCode: generateIssueCode(),externalOrgId: ticketData.externalOrganization?.id || ''
//       }));
//
//     }, []);
//
//       const handleChange = (e) => {
//         setTicketData({ ...ticketData, [e.target.name]: e.target.value });
//       };
//
//         const handleSubmit = async (e) => {
//           e.preventDefault();
//           setSuccessMsg('');
//           setErrorMsg('');
//
//           try {
//             let newRemarks = ticketData.remarks || [];
//
//             // Only append remarkText if not empty
//             if (isEditMode && remarkText.trim()) {
//               newRemarks = [...newRemarks, { remarkText: remarkText.trim() }];
//             }
//
//             const payload = {
//               id: ticketData.id,
//               issueCode: ticketData.issueCode,
//               description: ticketData.description,
//               priority: ticketData.priority,
//               status: ticketData.status,
//               createdAt: ticketData.createdAt,
//               assignedTo: ticketData.assignedTo?.id || ticketData.assignedTo,
//               externalOrgId: ticketData.externalOrgId,
//               remarks: newRemarks
//             };
//
//             if (isEditMode) {
//               await axiosInstance.post('/ticket/update', payload);
//               setSuccessMsg('✅ Ticket updated successfully!');
//             setRemarkText('');
//             await fetchTicket();
//           setSuccessMsg('✅ Ticket updated successfully!');
//
//         } else {
//           await axiosInstance.post('/ticket/add', ticketData);
//           setSuccessMsg('✅ Ticket created successfully!');
//           setTicketData({
//             issueCode: '',
//             description: '',
//             priority: 'Medium',
//             status: 'Saved',
//             assignedTo: '',
//             externalOrgId:'',
//             remarks: [],
//           });
//         }
//         const existingTickets = JSON.parse(localStorage.getItem('tickets')) || [];
//         const newTicket = {
//           ...ticketData,
//           id: Date.now(),
//           status: 'Saved' // Adding default status
//         };
//         const updatedTickets = [newTicket, ...existingTickets];
//         localStorage.setItem('tickets', JSON.stringify(updatedTickets));
//         setSuccessMsg('✅ Ticket updated successfully!');
//         setRemarkText('');
//         await fetchTicket();
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//         return
//       } catch (error) {
//         console.error('Ticket save failed:', error);
//         setErrorMsg(`❌ Ticket ${isEditMode ? 'update' : 'creation'} failed.`);
//       }
//     };
//
//     return (
//       <div className="max-w-3xl mx-auto p-8 bg-white text-gray-900 rounded-lg shadow-lg mt-10">
//         <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b pb-2">
//           {isEditMode ? '✏️ Edit Ticket' : '📝 Create a Ticket'}
//         </h2>
//
//         {successMsg && <p className="text-green-600 font-medium mb-4">{successMsg}</p>}
//         {errorMsg && <p className="text-red-600 font-medium mb-4">{errorMsg}</p>}
//
//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Issue Code - Now read-only and auto-generated */}
//           <div>
//             <label className="block text-sm font-medium text-gray-800 mb-1">Issue Code</label>
//             <input
//               type="text"
//               name="issueCode"
//               value={ticketData.issueCode}
//               onChange={handleChange}
//               disabled={isEditMode} // prevent editing if in edit mode
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="e.g. 0425/01"
//               required
//             />
//             <p className="text-xs text-gray-500 mt-1">Automatically generated</p>
//           </div>
//
//           {/* Description */}
//           <div>
//             <label className="block text-sm font-medium text-gray-800 mb-1">Description</label>
//             <textarea
//               name="description"
//               value={ticketData.description}
//               onChange={handleChange}
//               disabled={isExternalUser}
//               rows="4"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Brief description of the issue"
//               required
//             />
//           </div>
//
//           {/* Priority */}
//           <div>
//             <label className="block text-sm font-medium text-gray-800 mb-1">Priority</label>
//             <select
//               name="priority"
//               value={ticketData.priority ?? ""}
//               onChange={handleChange}
//               disabled={isExternalUser}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="Critical">🔴 Critical</option>
//               <option value="High">🟠 High</option>
//               <option value="Medium">🟡 Medium</option>
//               <option value="Low">🟢 Low</option>
//             </select>
//           </div>
//
//           {/* Status */}
//           <div>
//             <label className="block text-sm font-medium text-gray-800 mb-1">Status</label>
//             <select
//               name="status"
//               value={ticketData.status}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//                      {!isExternalUser &&<option value="SAVED">Saved</option>}
//                      {!isExternalUser && <option value="ASSIGNED">Assigned</option>}
//                         <option value="RESOLVED">Resolved</option>
//                      {!isExternalUser && <option value="CLOSED">Closed</option>}
//                         <option value="SENT_BACK">Sent Back</option>
//                         <option value="ON_HOLD">On Hold</option>
//                         {isExternalUser && <option value="IN_PROGRESS">In Progress</option>}
//             </select>
//
//                       </div>
//
//           {/* Assigned To */}
//           <label className="block text-sm font-medium text-gray-700">Assign To</label>
//   <select
//     name="assignedTo"
//     value={ticketData.assignedTo ?ticketData.assignedTo.id: ""} // ✅ Fallback to empty string if null or undefined
//     onChange = {handleChange}
//     disabled={isExternalUser}
//     className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
//   >
//     <option value="">-- Select a User --</option>
//     {users.map((user) => (
//       <option key={user.id} value={user.id}>
//         {user.fname} ({user.email})
//       </option>
//     ))}
//   </select>
//
//     {/* External Organization Dropdown */}
//     <div>
//         <label className="block text-sm font-medium mb-1">External Organization</label>
//             <select
//               name="externalOrgId"
//               value={ticketData.externalOrgId || ticketData.externalOrganization?.id || ''}
//               onChange={handleChange}
//               disabled={isExternalUser}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">-- Select External Organization --</option>
//               {externalOrganizations.map((org) => (
//                 <option key={org.id} value={org.id}>
//                   {org.extName} ({org.extMail})
//                 </option>
//               ))}
//             </select>
//
//         </div>
//
//
//     {isEditMode && ticketData.remarks && ticketData.remarks.length > 0 && (
//       <div id="remarks-section" className="mt-4">
//         <label className="block text-sm font-medium text-gray-800 mb-2">Remarks History</label>
//
//         <div
//           className="flex flex-col gap-3 bg-gray-100 p-4 rounded shadow-inner max-h-96 overflow-y-auto"
//           ref={remarksEndRef}
//         >
//           {(isExternalUser ? [...ticketData.remarks] : ticketData.remarks).map((r, index, arr) => {
//             const isReply = r.reply;
//             const alignLeft = isExternalUser ? !isReply : isReply;
//             const isLast = index === arr.length - 1;
//
//             return (
//               <div
//                 key={index}
//                 className={`flex ${alignLeft ? 'justify-start' : 'justify-end'}`}
//               >
//                 <div
//                   className={`max-w-xs px-4 py-2 rounded-lg text-sm shadow ${
//                     alignLeft ? 'bg-white text-gray-800' : 'bg-blue-600 text-white'
//                   }`}
//                 >
//                   <div className="font-semibold mb-1">{r.authorUsername}</div>
//                   <div>{r.remarkText}</div>
//
//                 </div>
//               </div>
//             );
//           })}
//          </div>
//       </div>
//  )}
//
//
//         {isEditMode && (
//           <div>
//             <label className="block text-sm font-medium text-gray-800 mb-1">Add Remark</label>
//             <textarea
//               name="remarkText"
//               value={remarkText}
//               onChange={(e) => setRemarkText(e.target.value)}
//               rows="3"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Type your remark here..."
//             />
//           </div>
//         )}
//
//
//
//           <button
//             type="submit"
//             className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300"
//           >
//             {isEditMode ? '✏️ Update Ticket' : '➕ Submit Ticket'}
//           </button>
//
//         </form>
// {/*         {isEditMode && <TicketHistory ticketId={ticketData?.id} />} */}
// {isEditMode && localStorage.getItem('roleRoleName') !== 'EXT_MEMBER' && (
//   <TicketHistory ticketId={ticketData?.id} />
// )}
//
//       </div>
//     );
//   };
//
//   export default TicketForm;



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
            setTicketData(res.data);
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

  useEffect(() => {
    if (!isEditMode) {
      const now = new Date();
      const day = String(now.getDate()).padStart(2, '0');
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const todayKey = now.toDateString();

      const counters = JSON.parse(localStorage.getItem('ticketCounters')) || {};
      if (!counters[todayKey] || counters.lastDate !== todayKey) {
        counters[todayKey] = 1;
        counters.lastDate = todayKey;
      } else {
        counters[todayKey] += 1;
      }

      localStorage.setItem('ticketCounters', JSON.stringify(counters));
      const code = `${day}${month}/${String(counters[todayKey]).padStart(2, '0')}-KTU`;

      setTicketData(prev => ({
        ...prev,
        issueCode: code,
        externalOrgId: prev.externalOrganization?.id || ''
      }));
    }
  }, [isEditMode]);

  useEffect(() => {
    if (isEditMode && ticketData.remarks.length > 0 && remarksEndRef.current) {
      remarksEndRef.current.scrollTop = remarksEndRef.current.scrollHeight;
    }
  }, [ticketData.remarks.length, isEditMode]);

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
        remarks
      };

      if (isEditMode) {
        await axiosInstance.post('/ticket/update', payload);
        setRemarkText('');
        setSuccessMsg('✅ Ticket updated successfully!');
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
          {isEditMode ? '✏️ Edit Ticket' : '📝 Create a Ticket'}
        </h2>
        {isEditMode && localStorage.getItem('roleRoleName') !== 'EXT_MEMBER' && (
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

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Issue Code */}
        <div>
          <label className="block text-sm font-medium">Issue Code</label>
          <input
            type="text"
            name="issueCode"
            value={ticketData.issueCode}
            readOnly
            className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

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

            required
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium">Priority</label>
          <select
            name="priority"
            value={ticketData.priority}
            onChange={handleChange}
            disabled={isExternalUser}
            className="w-full border border-gray-300 bg-white text-black rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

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
        {isEditMode && ticketData.remarks.length > 0 && (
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

