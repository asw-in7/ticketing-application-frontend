import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom'; // React Router hook for navigation
import AddRoleModal from './AddRoleModal'; // Assuming you still have a modal for adding roles
import { fetchPermissionsByFeatureType, hasFeaturePermission } from '../../PermissionsUtils'; 
import { axiosInstance } from '../../axios';
import { showErrorToast } from '../../toastAlert';

const RolePage = () => {
    const [roles, setRoles] = useState([]);
    const [error] = useState(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const navigate = useNavigate(); // Hook to navigate to different routes
    const featureTypeName = 'role';
    const [permissions, setPermissions] = useState([]);

    // Memoized function to fetch roles from the API
    const fetchRoles = useCallback(async () => {
        try {
            const response = await axiosInstance.get(`/role/page`, {
                params: { page: currentPage, size: 10 },
            });

            setRoles(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            showErrorToast(error.message);
        }
    }, [currentPage]);

    const addRole = async (roleData) => {
        try {
            const response = await axiosInstance.post(`/role/add`, roleData);
            if (response.status === 200) {
                fetchRoles(); // Reload the roles after adding
                setIsAddModalOpen(false); // Close the modal
                showSuccessToast("Success");
            } else {
                showErrorToast('Failed to add role');
            }
        } catch (error) {
            showErrorToast('Error adding role:', error);
        }
    };

    const handleEditClick = (roleId) => {
        navigate(`/roles/edit/${roleId}`); // Navigate to the edit role page with roleId as a route param
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 0 && newPage < totalPages) {
            setCurrentPage(newPage);
        }
    };

    useEffect(() => {
        fetchRoles();
        const loadPermissions = async () => {
            const perms = await fetchPermissionsByFeatureType(featureTypeName);
            setPermissions(perms);
        };

        loadPermissions();
    }, [fetchRoles]);

    return (
        <div className="flex flex-col items-start p-8">
            <h1 className="text-3xl font-bold mb-4">Roles Table</h1>

            {/* Add Role Button */}
            {hasFeaturePermission(permissions,'ADD') && (
            <button
                onClick={() => setIsAddModalOpen(true)}
                className="mb-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
                Add Role
            </button>
            )}

            {/* Modal for adding role */}
            <AddRoleModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={addRole}
            />

            {/* Display error if fetch fails */}
            {error && <div className="text-red-500">Error: {error}</div>}

            {/* Roles Table */}
            {!error && roles.length > 0 ? (
                <table className="min-w-full table-auto border-collapse border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border border-gray-300 px-4 py-2">ID</th>
                            <th className="border border-gray-300 px-4 py-2">Role Name</th>
                            <th className="border border-gray-300 px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {roles.map((role) => (
                            <tr key={role.id} className="bg-white odd:bg-gray-100">
                                <td className="border border-gray-300 px-4 py-2">{role.id}</td>
                                <td className="border border-gray-300 px-4 py-2">{role.roleName}</td>
                                <td className="border border-gray-300 px-4 py-2">
                                    <button
                                        onClick={() => handleEditClick(role.id)}
                                        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                !error && <div className="text-gray-600 mt-4">No roles found</div>
            )}

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-4">
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 0}
                    className="bg-gray-300 text-gray-600 px-4 py-2 rounded hover:bg-gray-400"
                >
                    Previous
                </button>
                <span>Page {currentPage + 1} of {totalPages}</span>
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage + 1 === totalPages}
                    className="bg-gray-300 text-gray-600 px-4 py-2 rounded hover:bg-gray-400"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default RolePage;
