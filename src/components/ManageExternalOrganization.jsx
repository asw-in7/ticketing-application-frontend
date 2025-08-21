import React, { useEffect, useState } from 'react';
import { FiEdit2, FiTrash2, FiUserPlus, FiEye } from 'react-icons/fi';
import { axiosInstance } from '../axios';

const ManageExternalOrganization = () => {
  const [orgs, setOrgs] = useState([]);
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [modalType, setModalType] = useState(null); // 'add' | 'edit' | 'view'
  const [formData, setFormData] = useState({ id: '', extName: '', extMail: '', extRole: '' });


  const fetchOrgs = async () => {
    try {
      const res = await axiosInstance.get('/external-orgs/list');
      setOrgs(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  useEffect(() => {
    fetchOrgs();
  }, []);

  const handleAddOrg = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/external-orgs/add', formData);
      fetchOrgs();
      closeModal();
    } catch (err) {
      console.error('Add error:', err);
    }
  };

  const handleUpdateOrg = async (e) => {
    e.preventDefault();
    try {
        await axiosInstance.post(`/external-orgs/update`, formData);
      fetchOrgs();
      closeModal();
    } catch (err) {
      console.error('Update error:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/external-orgs/${id}`);
      fetchOrgs();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const openModal = (type, org = null) => {
    setModalType(type);
    setSelectedOrg(org);
  if (org) {
  setFormData({ 
    id: org.id, 
    extName: org.extName || '', 
    extMail: org.extMail || '', 
    extRole: org.extRole || '' 
  });
} else {
  setFormData({ id: '', extName: '', extMail: '', extRole: '' });
}

  };

  const closeModal = () => {
    setModalType(null);
    setSelectedOrg(null);
    setFormData({ extName: '', extMail: '' });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">🏢 Manage External Organisations</h2>
        <button onClick={() => openModal('add')} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
          <FiUserPlus /> Add Organisation
        </button>
      </div>

      <table className="w-full text-left border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Organisation Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orgs.map(org => (
            <tr key={org.id} className="border-t">
              <td className="p-3">{org.extName}</td>
              <td className="p-3">{org.extMail}</td>
              <td className="p-3 flex gap-2">
                <button onClick={() => openModal('view', org)} className="p-1 bg-green-100 text-green-600 rounded hover:bg-green-200" title="View"><FiEye /></button>
                <button onClick={() => openModal('edit', org)} className="p-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"title="Edit"><FiEdit2 /></button>
                <button onClick={() => handleDelete(org.id)} className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200" title="Delete"><FiTrash2 /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {modalType && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
            <button onClick={closeModal} className="absolute top-3 right-3 text-gray-500 hover:text-black">&times;</button>

            {modalType === 'add' && (
              <>
                <h3 className="text-xl font-semibold mb-4">➕ Add Organisation</h3>
                <form onSubmit={handleAddOrg} className="space-y-4">
                  <div>
                    <label className="block mb-1 font-medium">Organisation Name</label>
                    <input
                      className="w-full p-2 rounded border border-gray-300 focus:ring-2 focus:ring-blue-500"
                      value={formData.extName}
                      onChange={e => setFormData({ ...formData, extName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">Email</label>
                    <input
                      type="email"
                      className="w-full p-2 rounded border border-gray-300 focus:ring-2 focus:ring-blue-500"
                      value={formData.extMail}
                      onChange={e => setFormData({ ...formData, extMail: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
                </form>
              </>
            )}

            {modalType === 'edit' && (
              <>
                <h3 className="text-xl font-semibold mb-4">✏️ Edit Organisation</h3>
                <form onSubmit={handleUpdateOrg} className="space-y-4">
                  <input
                   className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.extName}
                    onChange={e => setFormData({ ...formData, extName: e.target.value })}
                    required
                  />
                  <input
                   className="w-full p-2 rounded border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="email"
                    value={formData.extMail}
                    onChange={e => setFormData({ ...formData, extMail: e.target.value })}
                    required
                  />
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Update</button>
                </form>
              </>
            )}

           {modalType === 'view' && (
  <>
    <h3 className="text-xl font-semibold mb-4">🏢 Organisation Details</h3>
    <div className="space-y-2">
      <p><strong>Name:</strong> {selectedOrg.extName}</p>
      <p><strong>Email:</strong> {selectedOrg.extMail}</p>
      <p><strong>Role:</strong> {selectedOrg.extRole}</p>
    </div>
  </>
)}

          </div>
        </div>
      )}
    </div>
  );
};

export default ManageExternalOrganization;

