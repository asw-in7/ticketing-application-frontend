
import React, { useEffect, useState, useRef } from 'react';
import { axiosInstance } from '../axios';
import { FiUser } from 'react-icons/fi';

const Header = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const res = await axiosInstance.get('/users/my-details');
        const userData = res.data;

        setUserDetails(userData);
        if (!localStorage.getItem('my-details')) {
          localStorage.setItem('my-details', JSON.stringify(userData));
        }
      } catch (err) {
        console.error('Failed to fetch user details:', err);
      }
    };

    const cachedUser = localStorage.getItem('my-details');
    if (cachedUser) {
      setUserDetails(JSON.parse(cachedUser));
    } else {
      fetchUserDetails();
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/ticketing/login';
  };

  return (
    <header className="bg-blue-600 text-white px-6 py-4 shadow-md flex justify-between items-center w-full relative">
      <h1 className="text-xl font-bold">KTU Ticket Management System</h1>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-1 bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100 transition"
        >
          <FiUser className="text-lg" />
{/*           <span>{userDetails?.roleRoleName ?? 'Role'}</span> */}
        </button>

        {/* Dropdown Box */}
        {showDropdown && userDetails && (
          <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg z-50 p-4 text-sm text-gray-800">
            <p className="mb-2 font-medium border-b pb-1">👤 <span className="text-blue-600">User Info</span></p>
            <p className="font-bold"><span className="font-semibold">Username:</span> {userDetails.fname}</p>
            <p className="font-bold"><span className="font-semibold">Role:</span> {userDetails.roleRoleName}</p>
            <p className="font-bold"><span className="font-semibold">Email:</span> {userDetails.email ?? userDetails.username}</p>
{/*             {userDetails.external && ( */}
{/*               <p><span className="font-semibold">External Org:</span> {userDetails.externalOrganizationName ?? 'N/A'}</p> */}
{/*             )} */}
            <button
              onClick={handleLogout}
              className="mt-3 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;



