
import React, { useEffect, useState, useRef } from 'react';
import { axiosInstance } from '../axios';
import { FiUser } from 'react-icons/fi';

const Header = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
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

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/ticketing/login';
  };

  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      const response = await axiosInstance.put('/users/change-password', {
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
      });
      alert('Password changed successfully');
      setShowChangePassword(false); // Hide the change password form
    } catch (error) {
      console.error('Error changing password:', error);
      alert('Failed to change password');
    }
  };


  const handlePasswordChangeInput = (e) => {
    const { name, value } = e.target;
    setPasswordData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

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

  // const handleLogout = () => {
  //   localStorage.clear();
  //   window.location.href = '/ticketing/login';
  // };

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

            {/* Change Password Section */}
            <button
              onClick={() => setShowChangePassword(!showChangePassword)}
              className="mt-3 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
            >
              Change Password
            </button>

            {showChangePassword && (
              <div className="mt-3">
                <input
                  type="password"
                  name="oldPassword"
                  value={passwordData.oldPassword}
                  onChange={handlePasswordChangeInput}
                  placeholder="Old Password"
                  className="w-full p-2 mb-2 border rounded"
                />
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChangeInput}
                  placeholder="New Password"
                  className="w-full p-2 mb-2 border rounded"
                />
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChangeInput}
                  placeholder="Confirm New Password"
                  className="w-full p-2 mb-2 border rounded"
                />
                <button
                  onClick={handlePasswordChange}
                  className="w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                >
                  Submit
                </button>
              </div>
            )}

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
