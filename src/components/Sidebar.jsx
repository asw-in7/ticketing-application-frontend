import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const linkClasses = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-blue-100 ${
      isActive ? 'bg-blue-200 font-semibold' : ''
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 min-h-screen">
      <nav className="space-y-4">
        <NavLink to="/dashboard" className={linkClasses}>
          🧾 Ticket Dashboard
        </NavLink>
        <NavLink to="/create-ticket" className={linkClasses}>
          ➕ Create Ticket
        </NavLink>
        <NavLink to="/manage-users" className={linkClasses}>
          👤 Manage Users
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
