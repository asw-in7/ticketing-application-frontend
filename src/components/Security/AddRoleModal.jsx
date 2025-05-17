import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import Select from "react-select"; // React Select for multi-select dropdown

import { axiosInstance } from '../../axios';
import { showErrorToast,showSuccessToast } from '../../toastAlert';

// Set the app element for accessibility
Modal.setAppElement("#root");

const AddRoleModal = ({ isOpen, onClose, onSubmit }) => {
    const [roleName, setRoleName] = useState("");
    const [featureTypes, setFeatureTypes] = useState([]);
    const [selectedFeatureTypes, setSelectedFeatureTypes] = useState([]);
    const [featuresByType, setFeaturesByType] = useState({});
    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [allowAllTickets, setAllowAllTickets] = useState(false);


    useEffect(() => {
        const fetchFeatureTypes = async () => {
            try {
                const response = await axiosInstance.get("/feature-type/list");
                setFeatureTypes(response.data);
            } catch (error) {
                showErrorToast("Error fetching feature types:", error);
            }
        };

        fetchFeatureTypes();
    }, []);

    const fetchFeatures = async (featureTypeId) => {
        try {
            const response = await axiosInstance.get(`/feature/list?featureTypeId=${featureTypeId}`);
            return response.data; // Return features for the feature type
        } catch (error) {
            showErrorToast("Error fetching features:", error);
            return [];
        }
    };

    const handleFeatureTypeChange = async (selectedOptions) => {
        setSelectedFeatureTypes(selectedOptions || []);
        const newFeaturesByType = { ...featuresByType };

        // Fetch features for any newly selected feature types
        for (const option of selectedOptions) {
            if (!newFeaturesByType[option.value]) {
                const features = await fetchFeatures(option.value);
                newFeaturesByType[option.value] = features;
            }
        }

        setFeaturesByType(newFeaturesByType);
    };

    const handleFeatureSelection = (featureId, checked) => {
        setSelectedFeatures((prev) =>
            checked ? [...prev, featureId] : prev.filter((id) => id !== featureId)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const roleData = { roleName, featureIds: selectedFeatures,allowAllTickets };
        onSubmit(roleData);
        setRoleName("");
        setSelectedFeatureTypes([]);
        setFeaturesByType({});
        setSelectedFeatures([]);
    };

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel="Add Role"
            style={{
                content: {
                    width: "600px",
                    height: "600px",
                    margin: "auto",
                    padding: "20px",
                },
                overlay: {
                    backgroundColor: "rgba(0, 0, 0, 0.75)",
                },
            }}
        >
            <h2 className="text-xl font-bold mb-4">Add Role</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block mb-2">Role Name</label>
                    <input
                        type="text"
                        value={roleName}
                        onChange={(e) => setRoleName(e.target.value)}
                        required
                        className="border border-gray-300 p-2 w-full"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Feature Types</label>
                    <Select
                        isMulti
                        options={featureTypes.map((type) => ({
                            value: type.id,
                            label: type.typeName,
                        }))}
                        value={selectedFeatureTypes}
                        onChange={handleFeatureTypeChange}
                        className="border border-gray-300"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2">Features</label>
                    {Object.keys(featuresByType).length > 0 ? (
                        <div className="max-h-50 overflow-y-auto border border-gray-300 p-2">
                            {Object.entries(featuresByType).map(([featureTypeId, features]) => (
                                <div key={featureTypeId} className="mb-4">
                                    <h3 className="font-bold text-sm mb-2">
                                        {featureTypes.find((ft) => ft.id === Number(featureTypeId))?.typeName}
                                    </h3>
                                    {features.map((feature) => (
                                        <div key={feature.id} className="mb-2">
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    value={feature.id}
                                                    onChange={(e) =>
                                                        handleFeatureSelection(
                                                            feature.id,
                                                            e.target.checked
                                                        )
                                                    }
                                                    checked={selectedFeatures.includes(feature.id)}
                                                    className="mr-2"
                                                />
                                                {feature.id} - {feature.featureName}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p>No features selected yet. Choose feature types to see features.</p>
                    )}
                </div>
                <div className="mb-4">
                    <label className="flex items-center space-x-2">
                        <input
                        type="checkbox"
                        checked={allowAllTickets}
                        defaultChecked={false}
                        onChange={(e) => setAllowAllTickets(e.target.checked)}
                        className="form-checkbox h-5 w-5 text-blue-600"
                        />
                        <span className="text-gray-700">Allow Access to All Tickets</span>
                    </label>
                </div>


                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Add Role
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="ml-2 bg-gray-300 text-gray-600 px-4 py-2 rounded hover:bg-gray-400"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default AddRoleModal;
