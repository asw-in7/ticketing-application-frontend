import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';

// Set the app element for accessibility
Modal.setAppElement('#root');

const AddFeatureTypeModal = ({ isOpen, onClose, onSubmit, featureType }) => {
    const [typeName, setTypeName] = useState('');

    useEffect(() => {
        if (featureType) {
            setTypeName(featureType.typeName);
        } else {
            setTypeName('');
        }
    }, [featureType]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const featureTypeData = { typeName };
        onSubmit(featureTypeData);
    };

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel="Add Feature Type"
            style={{
                content: {
                    width: '400px',  // Set your desired width
                    height: '250px',  // Set your desired height
                    margin: 'auto',    // Center the modal
                    padding: '20px',   // Add padding
                },
                overlay: {
                    backgroundColor: 'rgba(0, 0, 0, 0.75)', // Optional: dark background overlay
                },
            }}
        >
            <h2 className="text-xl font-bold mb-4">
                {featureType ? 'Edit Feature Type' : 'Add Feature Type'}
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block mb-2">Feature Type Name</label>
                    <input
                        type="text"
                        value={typeName}
                        onChange={(e) => setTypeName(e.target.value)}
                        required
                        className="border border-gray-300 p-2 w-full"
                    />
                </div>
                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        {featureType ? 'Update' : 'Add'} Feature Type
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

export default AddFeatureTypeModal;
