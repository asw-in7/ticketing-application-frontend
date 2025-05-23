import React, { useEffect, useState } from 'react';
import { FiEdit2, FiTrash2, FiUserPlus, FiEye } from 'react-icons/fi';
import { axiosInstance } from '../axios';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(null); // 'add' | 'edit' | 'view'

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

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
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/users/add', formData);
      fetchUsers();
      closeModal();
    } catch (error) {
      console.error('Add error:', error);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.put(`/users/${selectedUser.id}`, {
        username: formData.fname,
        email: formData.email,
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
        username: user.fname || '',
        email: user.email || '',
        password: '',
      });
    } else {
      setFormData({ fname: '', email: '', password: '' });
    }
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
    setFormData({ username: '', email: '', password: '' });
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
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
            <button onClick={closeModal} className="absolute top-3 right-3 text-gray-500 hover:text-black">&times;</button>

            {modalType === 'add' && (
              <>
                <h3 className="text-xl font-semibold mb-4">➕ Add User</h3>
                <form onSubmit={handleAddUser} className="space-y-4">
                  <input className="w-full border p-2 rounded" placeholder="Name" value={formData.fname} onChange={e => setFormData({ ...formData, fname: e.target.value })} required />
                  <input className="w-full border p-2 rounded" placeholder="Email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                  <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
                </form>
              </>
            )}

            {modalType === 'edit' && (
              <>
                <h3 className="text-xl font-semibold mb-4">✍️ Edit User</h3>
                <form onSubmit={handleUpdateUser} className="space-y-4">
                  <input className="w-full border p-2 rounded" value={formData.fname} onChange={e => setFormData({ ...formData, username: e.target.value })} required />
                  <input className="w-full border p-2 rounded" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
                </form>
              </>
            )}

            {modalType === 'view' && (
              <>
                <h3 className="text-xl font-semibold mb-4">👤 User Details</h3>
                <div className="space-y-2">
                  <p><strong>Username:</strong> {selectedUser.fname}</p>
                  <p><strong>Email:</strong> {selectedUser.email}</p>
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
