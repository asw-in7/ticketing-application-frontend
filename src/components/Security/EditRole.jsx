import React, { useState, useEffect } from "react";

import { useParams, useNavigate } from "react-router-dom";
import { axiosInstance } from '../../axios';
import { showErrorToast,showSuccessToast } from '../../toastAlert';

const EditRolePage = () => {
    const { roleId } = useParams();
    const navigate = useNavigate();

    const [roleName, setRoleName] = useState("");
    const [featuresByType, setFeaturesByType] = useState({});
    const [selectedFeatures, setSelectedFeatures] = useState([]);

    useEffect(() => {
        const fetchRoleAndFeatures = async () => {
            try {
                // Fetch the role data
                const roleResponse = await axiosInstance.get("/role/get", {
                    params: { id: roleId },
                });
                setRoleName(roleResponse.data.roleName);
                const existingFeatureIds = roleResponse.data.features.map((f) => f.id);
        
                // Fetch all feature types with features included
                const featureTypesResponse = await axiosInstance.get("/feature-type/list", {
                    params: { featureRequired: true }, // Pass the featureRequired parameter
                });
                
        
                // Process the feature types and features
                const featuresByType = {};
                for (const featureType of featureTypesResponse.data) {
                    featuresByType[featureType.id] = {
                        typeName: featureType.typeName,
                        features: featureType.features.map((feature) => ({
                            ...feature,
                            isSelected: existingFeatureIds.includes(feature.id), // Mark existing features as selected
                        })),
                    };
                }
        
                setFeaturesByType(featuresByType);
                setSelectedFeatures(existingFeatureIds);
            } catch (error) {
                showErrorToast("Error fetching role or feature data");
            }
        };
        

        fetchRoleAndFeatures();
    }, [roleId]);

    const handleFeatureSelection = (featureId, checked) => {
        setSelectedFeatures((prev) =>
            checked ? [...prev, featureId] : prev.filter((id) => id !== featureId)
        );

        // Update the `isSelected` property for the specific feature
        setFeaturesByType((prevFeaturesByType) => {
            const updatedFeaturesByType = { ...prevFeaturesByType };
            for (const featureTypeId in updatedFeaturesByType) {
                const featureType = updatedFeaturesByType[featureTypeId];
                const updatedFeatures = featureType.features.map((feature) =>
                    feature.id === featureId ? { ...feature, isSelected: checked } : feature
                );
                updatedFeaturesByType[featureTypeId] = { ...featureType, features: updatedFeatures };
            }
            return updatedFeaturesByType;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const roleData = { roleName, featureIds: selectedFeatures };
            await axiosInstance.put(`/role/edit`, roleData, {
                params: { id: roleId }, // Add roleId as a request parameter
            });
            showSuccessToast("Role updated successfully");
            navigate("/role/view");
        } catch (error) {
            showErrorToast("Error saving role");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-6xl mx-auto bg-white p-8 shadow-lg">
                <h1 className="text-2xl font-bold mb-4">Edit Role</h1>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block mb-2 font-semibold">Role Name</label>
                        <input
                            type="text"
                            value={roleName}
                            onChange={(e) => setRoleName(e.target.value)}
                            required
                            className="border border-gray-300 p-2 w-full rounded"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2 font-semibold">Permissions</label>
                        <div className="border border-gray-300 p-4 rounded max-h-96 overflow-y-auto">
                            {Object.entries(featuresByType).map(([featureTypeId, featureTypeData]) => (
                                <div key={featureTypeId} className="mb-6">
                                    <h3 className="font-semibold mb-2">{featureTypeData.typeName}</h3>
                                    {featureTypeData.features.map((feature) => (
                                        <div key={feature.id} className="mb-2">
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    value={feature.id}
                                                    checked={feature.isSelected}
                                                    onChange={(e) =>
                                                        handleFeatureSelection(
                                                            feature.id,
                                                            e.target.checked
                                                        )
                                                    }
                                                    className="mr-2"
                                                />
                                                {feature.featureName}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => navigate("/role/view")}
                            className="mr-4 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditRolePage;
