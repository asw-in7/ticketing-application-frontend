import React, { useEffect, useState, useCallback } from 'react';
import AddFeatureModal from './AddFeatureModal'; // Import the Modal
import { useLocation } from 'react-router-dom';

import { axiosInstance } from '../../axios';
import { showErrorToast, showSuccessToast } from '../../toastAlert';
import { fetchPermissionsByFeatureType,hasFeaturePermission } from '../../PermissionsUtils';

const Feature = () => {
    const location = useLocation();
    const featureTypeId = location.state?.featureTypeId || null;

    const [features, setFeatures] = useState([]);
    const [error] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false); // State for opening modal
    const [currentPage, setCurrentPage] = useState(0); // State for current page
    const [totalPages, setTotalPages] = useState(0); // State for total pages
    const [selectedFeature, setSelectedFeature] = useState(null); // State for editing
    const featureTypeName = 'FEATURE';
    const [permissions, setPermissions] = useState([]);

    // Memoized function to fetch features from the API
    const fetchFeatures = useCallback(async () => {
        try {
            // Build params dynamically based on featureTypeId
            const params = { 
                page: currentPage, 
                size: 10,
                ...(featureTypeId && { featureTypeId }) // Include featureTypeId only if it's not null
            };
    
            const response = await axiosInstance.get(`/feature/page`, { params });
    
            setFeatures(response.data.content); // Set the list of features
            setTotalPages(response.data.totalPages); // Set total pages for pagination
        } catch (error) {
            showErrorToast(error.message); // Display error message
        }
    }, [currentPage, featureTypeId]);

    

    const addOrUpdateFeature = async (featureData) => {
        try {
            const response = selectedFeature
                ? await axiosInstance.put(`/feature/edit`, featureData, {
                    params: { id: selectedFeature.id }
                })
                : await axiosInstance.post(`/feature/add`, featureData);
    
            if (response.status === 200 || response.status === 201) {
                fetchFeatures(); // Reload features after adding or editing
                setIsModalOpen(false); // Close the modal
                showSuccessToast("Success");
                setSelectedFeature(null); // Clear selected feature
            } else {
                showErrorToast('Failed to add or update feature');
            }
        } catch (error) {
            showErrorToast('Error adding or updating feature:', error);
        }
    };

    // Function to change page
    const handlePageChange = (newPage) => {
        if (newPage >= 0 && newPage < totalPages) {
            setCurrentPage(newPage);
        }
    };

    // Function to open the edit modal with selected feature
    const handleEdit = (feature) => {
        setSelectedFeature(feature);
        setIsModalOpen(true);
    };

    // useEffect to call the fetch function on component mount and page change
    useEffect(() => {
        fetchFeatures();
        const loadPermissions = async () => {
            const perms = await fetchPermissionsByFeatureType(featureTypeName);
            setPermissions(perms);
        };

        loadPermissions();
    }, [fetchFeatures]); // Call fetchFeatures when it changes

    return (
        <div className="flex flex-col items-start p-8">
            <h1 className="text-3xl font-bold mb-4">Features Table</h1>

            {/* Add Feature Button */}
            {hasFeaturePermission(permissions,'ADD') && (
            <button
                onClick={() => setIsModalOpen(true)}
                className="mb-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
                Add Feature
            </button>
            )}

            {/* Modal for adding/editing feature */}
            <AddFeatureModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedFeature(null); // Reset selected feature on close
                }}
                onSubmit={addOrUpdateFeature}
                feature={selectedFeature}
            />

            {/* If error occurs during fetch, display error message */}
            {error && <div className="text-red-500">Error: {error}</div>}

            {/* Features Table */}
            {!error && features.length > 0 ? (
                <table className="min-w-full table-auto border-collapse border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border border-gray-300 px-4 py-2">ID</th>
                            <th className="border border-gray-300 px-4 py-2">Name</th>
                            <th className="border border-gray-300 px-4 py-2">Endpoint</th>
                            {/* <th className="border border-gray-300 px-4 py-2">Feature Type</th> */}
                            <th className="border border-gray-300 px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {features.map((feature) => (
                            <tr key={feature.id} className="bg-white odd:bg-gray-100">
                                <td className="border border-gray-300 px-4 py-2">{feature.id}</td>
                                <td className="border border-gray-300 px-4 py-2">{feature.featureName}</td>
                                <td className="border border-gray-300 px-4 py-2">{feature.endpoint}</td>
                                {/* <td className="border border-gray-300 px-4 py-2">{feature.featureType.name}</td> */}
                                <td className="border border-gray-300 px-4 py-2">
                                    <button 
                                        className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                                        onClick={() => handleEdit(feature)}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                !error && <div className="text-gray-600 mt-4">No features found</div>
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

export default Feature;
