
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
        localStorage.setItem('isExternalUser', external);
           if(localStorage.getItem('my-details') === null){
            localStorage.setItem('my-details', JSON.stringify(res.data));
         }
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
                      ➕ Create
                    </NavLink>

            <NavLink to="/manage-users" className={linkClasses}>
              👤 Manage Users
            </NavLink>

            <NavLink to="/external-orgs" className={linkClasses}>
              🏢 Manage External Organization
            </NavLink>
            <NavLink to="/records" className={linkClasses}>
  📂 Records
</NavLink>

          </>
          
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;


// import React, { useEffect, useState } from 'react';
// import { NavLink } from 'react-router-dom';
// import { axiosInstance } from '../axios';
//
// const Sidebar = () => {
//   const [isExternalUser, setIsExternalUser] = useState(false);
//
//   useEffect(() => {
//     const cachedDetails = localStorage.getItem('my-details');
//
//     if (cachedDetails) {
//       try {
//         const parsed = JSON.parse(cachedDetails);
//         setIsExternalUser(parsed.external === true);
//       } catch (e) {
//         console.error('Failed to parse cached user details:', e);
//       }
//     } else {
//       const fetchUserDetails = async () => {
//         try {
//           const res = await axiosInstance.get('/users/my-details');
//           const user = res.data;
//           localStorage.setItem('my-details', JSON.stringify(user));
//           setIsExternalUser(user.external === true);
//         } catch (error) {
//           console.error('Failed to fetch user details:', error);
//         }
//       };
//       fetchUserDetails();
//     }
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
//         {/* Show admin options only if not external user */}
//         {!isExternalUser && (
//           <>
//             <NavLink to="/ticket-form" className={linkClasses}>
//               ➕ Create Ticket
//             </NavLink>
//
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

