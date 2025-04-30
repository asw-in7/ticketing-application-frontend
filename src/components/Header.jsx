import React from 'react';

const Header = () => {
  return (
    <header className="bg-blue-600 text-white px-6 py-4 shadow-md flex justify-between items-center w-full">
      <h1 className="text-xl font-bold">KTU Ticket Management System</h1>
      <div>
        <button
          onClick={() => {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }}
          className="bg-white text-blue-600 px-4 py-1 rounded hover:bg-gray-100 transition duration-300"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
