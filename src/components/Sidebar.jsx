// import React from 'react';
// import { NavLink } from 'react-router-dom';
//
// const Sidebar = () => {
//   const linkClasses = ({ isActive }) =>
//     `flex items-center gap-2 px-4 py-2 rounded transition-all duration-200 hover:bg-blue-100 hover:shadow-sm ${
//       isActive ? 'bg-blue-200 font-semibold shadow-md' : ''
//     }`;
//
//   return (
//     <aside className="w-64 bg-white border-r border-gray-200 p-4 min-h-screen shadow">
//       <nav className="space-y-3">
//         <NavLink to="/dashboard" className={linkClasses}>
//           🧾 Ticket Dashboard
//         </NavLink>
//         <NavLink to="/ticket-form" className={linkClasses}>
//           ➕ Create Ticket
//         </NavLink>
//         <NavLink to="/manage-users" className={linkClasses}>
//           👤 Manage Users
//         </NavLink>
//         <NavLink to="/external-orgs" className={linkClasses}>
//           🏢 Manage External Organization
//         </NavLink>
//       </nav>
//     </aside>
//   );
// };
//
// export default Sidebar;
//
// import React, { useEffect, useState } from 'react';
// import { NavLink } from 'react-router-dom';
// import { axiosInstance } from '../axios'; // adjust path if needed
//
// const Sidebar = () => {
//   const [role, setRole] = useState('');
//
//   useEffect(() => {
//     const fetchRole = async () => {
//       try {
//         const res = await axiosInstance.get('/users/my-details');
//         setRole(res.data.role?.roleName || '');
//       } catch (error) {
//         console.error('Failed to fetch role:', error);
//       }
//     };
//     fetchRole();
//   }, []);
//
//   const linkClasses = ({ isActive }) =>
//     `flex items-center gap-2 px-4 py-2 rounded transition-all duration-200 hover:bg-blue-100 hover:shadow-sm ${
//       isActive ? 'bg-blue-200 font-semibold shadow-md' : ''
//     }`;
//
//   return (
//     <aside className="w-64 bg-white border-r border-gray-200 p-4 min-h-screen shadow">
//       <nav className="space-y-3">
//         <NavLink to="/dashboard" className={linkClasses}>
//           🧾 Ticket Dashboard
//         </NavLink>
//
//         <NavLink to="/ticket-form" className={linkClasses}>
//           ➕ Create Ticket
//         </NavLink>
//
//         {/* Only show for non-EXT_MEMBER users */}
//         {role.roleName !== 'EXT_MEMBER' && (
//           <>
//             <NavLink to="/manage-users" className={linkClasses}>
//               👤 Manage Users
//             </NavLink>
//
//             <NavLink to="/external-orgs" className={linkClasses}>
//               🏢 Manage External Organization
//             </NavLink>
//           </>
//         )}
//       </nav>
//     </aside>
//   );
// };
//
// export default Sidebar;

import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { axiosInstance } from '../axios'; // adjust if path is different

const Sidebar = () => {
  const [isExternalUser, setIsExternalUser] = useState(false);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const res = await axiosInstance.get('/users/my-details');
        const { external } = res.data;

        setIsExternalUser(external === true); // Store in local state
        localStorage.setItem('isExternalUser', external); // Also store in localStorage for other components
      } catch (error) {
        console.error('Failed to fetch user details:', error);
      }
    };

    fetchUserDetails();
  }, []);

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded transition-all duration-200 hover:bg-blue-100 hover:shadow-sm ${
      isActive ? 'bg-blue-200 font-semibold shadow-md' : ''
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 min-h-screen shadow">
      <nav className="space-y-3">
        <NavLink to="/dashboard" className={linkClasses}>
          🧾 Ticket Dashboard
        </NavLink>



        {/* Only show admin features if NOT an external user */}
        {!isExternalUser && (
          <>
            <NavLink to="/ticket-form" className={linkClasses}>
                      ➕ Create Ticket
                    </NavLink>

            <NavLink to="/manage-users" className={linkClasses}>
              👤 Manage Users
            </NavLink>

            <NavLink to="/external-orgs" className={linkClasses}>
              🏢 Manage External Organization
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;

