import React, { useEffect, useState, useCallback } from 'react';
import AddFeatureTypeModal from './AddFeatureTypeModal'; // Make sure this component exists and works
import { useNavigate } from 'react-router-dom';
import { axiosInstance } from '../../axios';
import { showErrorToast, showSuccessToast } from '../../toastAlert';
import { fetchPermissionsByFeatureType,hasFeaturePermission } from '../../PermissionsUtils';

const FeatureType = () => {
  const [featureTypes, setFeatureTypes] = useState([]);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedFeatureType, setSelectedFeatureType] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const featureTypeName = 'FEATURE_TYPE';
  const navigate = useNavigate();

  const fetchFeatureTypes = useCallback(async () => {
    try {
      const response = await axiosInstance.get(`/feature-type/page`, {
        params: { page: currentPage, size: 10 },
      });
      setFeatureTypes(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (err) {
      showErrorToast(err.message);
      setError(err.message);
    }
  }, [currentPage]);

  const addOrUpdateFeatureType = async (featureTypeData) => {
    try {
      const response = selectedFeatureType
        ? await axiosInstance.put(`/feature-type/edit/${selectedFeatureType.id}`, featureTypeData)
        : await axiosInstance.post(`/feature-type/add`, featureTypeData);

      if (response.status === 200 || response.status === 201) {
        fetchFeatureTypes();
        setIsModalOpen(false);
        setSelectedFeatureType(null);
        showSuccessToast('Success');
      } else {
        showErrorToast('Failed to add or update feature type');
      }
    } catch (err) {
      showErrorToast(`Error adding or updating feature type: ${err.message}`);
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleEdit = (featureType) => {
    setSelectedFeatureType(featureType);
    setIsModalOpen(true);
  };

  const navigateToFeatures = (featureTypeId) => {
    navigate('/feature/view', { state: { featureTypeId } });
  };

  useEffect(() => {
    fetchFeatureTypes();
    const loadPermissions = async () => {
      const perms = await fetchPermissionsByFeatureType(featureTypeName);
      setPermissions(perms);
    };
    loadPermissions();
  }, [fetchFeatureTypes]);

  return (
    <div className="flex flex-col items-start p-8">
      <h1 className="text-3xl font-bold mb-4">Feature Types Table</h1>

      {hasFeaturePermission(permissions, 'ADD') && (
        <button
          onClick={() => setIsModalOpen(true)}
          className="mb-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Feature Type
        </button>
      )}

      <AddFeatureTypeModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedFeatureType(null);
        }}
        onSubmit={addOrUpdateFeatureType}
        featureType={selectedFeatureType}
      />

      {error && <div className="text-red-500">Error: {error}</div>}

      {!error && featureTypes.length > 0 ? (
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">ID</th>
              <th className="border border-gray-300 px-4 py-2">Type Name</th>
              <th className="border border-gray-300 px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {featureTypes.map((featureType) => (
              <tr key={featureType.id} className="bg-white odd:bg-gray-100">
                <td className="border border-gray-300 px-4 py-2">{featureType.id}</td>
                <td className="border border-gray-300 px-4 py-2">{featureType.typeName}</td>
                <td className="border border-gray-300 px-4 py-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                    onClick={() => handleEdit(featureType)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 ml-2"
                    onClick={() => navigateToFeatures(featureType.id)}
                  >
                    View Features
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !error && <div className="text-gray-600 mt-4">No feature types found</div>
      )}

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 0}
          className="bg-gray-300 text-gray-600 px-4 py-2 rounded hover:bg-gray-400"
        >
          Previous
        </button>
        <span>
          Page {currentPage + 1} of {totalPages}
        </span>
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

export default FeatureType;
