import React, { useEffect, useState } from 'react';
import { FiEdit2, FiTrash2, FiUserPlus, FiEye } from 'react-icons/fi';
import { axiosInstance } from '../axios';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(null); // 'add' | 'edit' | 'view'
const [roles, setRoles] = useState([]);
const [role, setRole] = useState('');

const [showExternalOrgDropdown, setShowExternalOrgDropdown] = useState(false); // Controls visibility of the external org dropdown
const [selectedExternalOrg, setSelectedExternalOrg] = useState(null); // Stores the selected external organization
const [orgs, setOrgs] = useState([]); // Stores the list of external organizations

useEffect(() => {
  const fetchOrgs = async () => {
    try {
      const res = await axiosInstance.get('/external-orgs/list');
      setOrgs(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  fetchOrgs();
}, []);

const fetchRoles = async () => {
  try {
    const response = await axiosInstance.get('/role/list'); // or the correct endpoint
    setRoles(response.data);
  } catch (error) {
    console.error('Failed to fetch roles:', error);
  }
};

 const [formData, setFormData] = useState({
  id: '',
  fname: '',
  email: '',
  password: '',
  confirmPassword: '',
  roleId: '', // Initialize as an empty string
  externalOrgId: '', // Initialize as an empty string
});
const handleRoleChange = (e) => {
  const selectedRoleId = e.target.value;
  setFormData({ ...formData, roleId: selectedRoleId, externalOrgId: '' });
  setShowExternalOrgDropdown(selectedRoleId === '4');
};


  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get('/users/list');
      setUsers(response.data);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };

  useEffect(() => {
  fetchUsers();
  fetchRoles();
}, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
     await axiosInstance.post('/users/add', {
  fname: formData.fname,
  email: formData.email,
  password: formData.password,
  confirmPassword: formData.confirmPassword,
  roleId: formData.roleId,
  externalOrgId: showExternalOrgDropdown ? formData.externalOrgId : null, // only send if needed
});

      fetchUsers();
      closeModal();
    } catch (error) {
      console.error('Add error:', error);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
  await axiosInstance.post('/users/update', {
  id: formData.id,
  username: formData.username,
  email: formData.email,
  roleId: formData.roleId,
  externalOrgId: showExternalOrgDropdown ? formData.externalOrgId : null,
});


      fetchUsers();
      closeModal();
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/users/${id}`);
      fetchUsers();
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const openModal = (type, user = null) => {
    setModalType(type);
    setSelectedUser(user);
   if (user) {
  setFormData({
    id: user.id,
    username: user.fname || '',
    email: user.email || '',
    password: '',
    confirmPassword: '',
    roleId: user.role?.id || '', // Optional chaining if role is nested
  });
} else {
  setFormData({ id: '', username: '', email: '', password: '', confirmPassword: '', roleId: '' });
}

  };

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
    setFormData({ username: '', email: '', password: '',confirmPassword: '' });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">👥 User Management</h2>
        <button onClick={() => openModal('add')} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
          <FiUserPlus /> Add User
        </button>
      </div>

      <table className="w-full text-left border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Username</th>
            <th className="p-3">Email</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="border-t">
              <td className="p-3">{user.fname}</td>
              <td className="p-3">{user.email}</td>
              <td className="p-3 flex gap-2">
                <button onClick={() => openModal('view', user)} className="p-1 bg-green-100 text-green-600 rounded hover:bg-green-200" title="View"><FiEye /></button>
                <button onClick={() => openModal('edit', user)} className="p-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200" title="Edit"><FiEdit2 /></button>
                <button onClick={() => handleDelete(user.id)} className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200" title="Delete"><FiTrash2 /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {modalType && (
        <div className="fixed inset-0 bg-white bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-6 relative max-h-[90vh] overflow-y-auto">

            <button onClick={closeModal} className="absolute top-3 right-3 text-white-500 hover:text-white">&times;</button>

            {modalType === 'add' && (
              <>
                <h3 className="text-xl font-semibold mb-4">➕ Add User</h3>
                <form onSubmit={handleAddUser} className="space-y-4 bg-white p-4 rounded shadow">
                  <div>
                    <label className="block mb-1 font-medium">Name</label>
                   <input
                      type="text"
                      className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                       placeholder="Enter Name"
                      value={formData.fname || ''}
                      onChange={e => setFormData({ ...formData, fname: e.target.value })}
                      required
                    />

                  </div>
                  <div>
                    <label className="block mb-1 font-medium">Email</label>
                    <input
                      type="email"
                      className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">Password</label>
                    <input
                      type="password"
                      className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={e => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">Confirm Password</label>
                    <input
                      type="password"
                      className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Confirm password"
                      value={formData.confirmPassword || ''}
                      onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                      required
                    />
                  </div>
                  {(!formData.password || !formData.confirmPassword) && (
                    <p className="text-red-600 text-sm">Please fill in both password fields.</p>
                  )}
                  {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-red-600 text-sm">Passwords do not match.</p>
                  )}
                  <div>
  <label className="block mb-1 font-medium">Role</label>
  <select
    className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
    value={formData.roleId}
    onChange={handleRoleChange}  // <-- use the new handler here
    required
  >
    <option value="">Select a role</option>
    {roles.map((role) => (
      <option key={role.id} value={role.id}>
        {role.roleName}
      </option>
    ))}
  </select>
</div>

{showExternalOrgDropdown && (
  <div>
    <label htmlFor="externalOrg" className="block mb-1 font-medium">External Organization</label>
    <select
      id="externalOrg"
      className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
      value={formData.externalOrgId}
      onChange={(e) => setFormData({ ...formData, externalOrgId: e.target.value })}
      required
    >
      <option value="">Select Organization</option>
      {orgs.map((org) => (
        <option key={org.id} value={org.id}>
          {org.extName}
        </option>
      ))}
    </select>
  </div>
)}


                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                    disabled={formData.password !== formData.confirmPassword}
                  >
                    Create
                  </button>
                </form>
              </>
            )}


            {modalType === 'edit' && (
              <>
                <h3 className="text-xl font-semibold mb-4">✍️ Edit User</h3>
                <form onSubmit={handleUpdateUser} className="space-y-4">
                  <input className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} required />
                  <input className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Update</button>
                </form>
              </>
            )}

            {modalType === 'view' && (
              <>
                <h3 className="text-xl font-semibold mb-4">👤 User Details</h3>
                <div className="space-y-2">
                  <p><strong>Username:</strong> {selectedUser.fname}</p>
                  <p><strong>Email:</strong> {selectedUser.email}</p>
                  <p><strong>Role:</strong> {selectedUser.role?.roleName || 'N/A'}</p>


                  {/* You can add more fields if needed */}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
