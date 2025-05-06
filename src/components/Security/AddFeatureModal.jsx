import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import { axiosInstance } from '../../axios';
import { showErrorToast } from '../../toastAlert';
// import { useLocation } from 'react-router-dom';

Modal.setAppElement('#root');

const AddFeatureModal = ({ isOpen, onClose, onSubmit, feature }) => {
    const [featureName, setFeatureName] = useState('');
    const [endpoint, setEndpoint] = useState('');

    const [authenticatedAccess, setAuthenticatedAccess] = useState(false);
    const [featureType, setFeatureType] = useState(null); // Selected FeatureType
    const [featureTypes, setFeatureTypes] = useState([]); // List of FeatureTypes
    const [roles, setRoles] = useState([]); // List of roles
    const [selectedRoles, setSelectedRoles] = useState([]); // Selected roles
    const [loadingFeatureTypes, setLoadingFeatureTypes] = useState(false); // Loading state
    const [loadingRoles, setLoadingRoles] = useState(false); // Loading state for roles
    // const location = useLocation();
    // const featureTypeId = location.state?.featureTypeId || null;
    // Fetch feature types
    useEffect(() => {
        const fetchFeatureTypes = async () => {
            try {
                setLoadingFeatureTypes(true);
                const response = await axiosInstance.get('/feature-type/list');
                setFeatureTypes(response.data); // Assuming the response is a list of feature types
                setLoadingFeatureTypes(false);
            } catch (error) {
                showErrorToast('Error fetching feature types:', error);
                setLoadingFeatureTypes(false);
            }
        };

        // Fetch roles
        const fetchRoles = async () => {
            try {
                setLoadingRoles(true);
                const response = await axiosInstance.get('/role/list');
                setRoles(response.data); // Assuming the response is a list of roles
                setLoadingRoles(false);
            } catch (error) {
                showErrorToast('Error fetching roles:', error);
                setLoadingRoles(false);
            }
        };

        if (isOpen) {
            fetchFeatureTypes();
            fetchRoles();
        }
    }, [isOpen]);

    useEffect(() => {
        if (feature) {
            setFeatureName(feature.featureName);
            setEndpoint(feature.endpoint);
            setFeatureType(feature.featureTypeId);
            setSelectedRoles(feature.roles?.map((role) => role.id) || []); // Set selected roles
        } else {
            setFeatureName('');
            setEndpoint('');
            setFeatureType('');
            setSelectedRoles([]); // Reset selected roles
        }
    }, [feature]);

    const handleRoleChange = (roleId) => {
        setSelectedRoles((prevSelectedRoles) =>
            prevSelectedRoles.includes(roleId)
                ? prevSelectedRoles.filter((id) => id !== roleId) // Deselect role
                : [...prevSelectedRoles, roleId] // Select role
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const featureData = {
            featureName,
            endpoint,
            featureTypeId: featureType,
            roleIds: selectedRoles, // Include selected roles
            authenticatedAccess: authenticatedAccess
        };
        onSubmit(featureData);
    };

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel="Add Feature"
            style={{
                content: {
                    width: '400px',
                    height: '650px',
                    margin: 'auto',
                    padding: '20px',
                },
                overlay: {
                    backgroundColor: 'rgba(0, 0, 0, 0.75)',
                },
            }}
        >
            <h2 className="text-xl font-bold mb-4">
                {feature ? 'Edit Feature' : 'Add Feature'}
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block mb-2">Feature Name</label>
                    <input
                        type="text"
                        value={featureName}
                        onChange={(e) => setFeatureName(e.target.value)}
                        required
                        className="border border-gray-300 p-2 w-full"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2">Endpoint</label>
                    <input
                        type="text"
                        value={endpoint}
                        onChange={(e) => setEndpoint(e.target.value)}
                        required
                        className="border border-gray-300 p-2 w-full"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2">Feature Type</label>
                    {loadingFeatureTypes ? (
                        <div>Loading feature types...</div>
                    ) : (
                    <select
                        value={featureType || ""} // Set default value
                        onChange={(e) => setFeatureType(e.target.value)}
                        required
                        disabled={!!featureType} // Disable if `featureType` is already set
                        className={`border border-gray-300 p-2 w-full text-black bg-white ${
                            featureType ? "bg-gray-100 cursor-not-allowed" : ""
                        }`}
                    >
                        <option value="">Select Feature Type</option>
                        {featureTypes.map((type) => (
                            <option key={type.id} value={type.id}>
                                {type.typeName}
                            </option>
                        ))}
                    </select>

                    )}
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Authenticated Access</label>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="authenticatedAccess"
                            checked={authenticatedAccess}
                            onChange={(e) => setAuthenticatedAccess(e.target.checked)}
                            className="mr-2"
                        />
                        <label htmlFor="authenticatedAccess">Grant access to all authenticated users</label>
                    </div>
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Roles</label>
                    {loadingRoles ? (
                        <div>Loading roles...</div>
                    ) : (
                        <div className="border border-gray-300 p-2 w-full">
                            {roles.map((role) => (
                                <div key={role.id} className="flex items-center mb-2">
                                    <input
                                        type="checkbox"
                                        id={`role-${role.id}`}
                                        checked={selectedRoles.includes(role.id)}
                                        onChange={() => handleRoleChange(role.id)}
                                        disabled={authenticatedAccess} // Disable roles selection if authenticatedAccess is checked
                                        className={`${authenticatedAccess ? "cursor-not-allowed opacity-50" : ""}`}
                                    />
                                    <label htmlFor={`role-${role.id}`} className="ml-2">
                                        {role.roleName}
                                    </label>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        {feature ? 'Update Feature' : 'Add Feature'}
                    </button>
                </div>
            </form>
            <button onClick={onClose} className="absolute top-2 right-2 text-gray-500">
                Close
            </button>
        </Modal>
    );
};

export default AddFeatureModal;
