import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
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
        <NavLink to="/ticket-form" className={linkClasses}>
          ➕ Create Ticket
        </NavLink>
        <NavLink to="/manage-users" className={linkClasses}>
          👤 Manage Users
        </NavLink>
        <NavLink to="/external-orgs" className={linkClasses}>
          🏢 Manage External Organization
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;

