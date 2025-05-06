    import {axiosInstance} from './axios';
import { showErrorToast } from './toastAlert';

// Utility to fetch and store permissions in local storage
export const fetchPermissions = async () => {
    try {
        const storedPermissions = localStorage.getItem('permissions');
        if (storedPermissions) {
            return JSON.parse(storedPermissions); // Return stored permissions if already fetched
        } else {
            debugger
            const response = await axiosInstance.get('/permission/all');
            const permissions = response.data;
            localStorage.setItem('permissions', JSON.stringify(permissions)); // Save to local storage
            return permissions;
        }
    } catch (error) {
        showErrorToast('Error fetching permissions');
        return [];
    }
};

// Utility to fetch permissions by feature type
export const fetchPermissionsByFeatureType = async (featureType) => {
    try {
        const storedPermissions = await fetchPermissions(); // Await the promise

        if (!Array.isArray(storedPermissions)) {
            throw new Error('Permissions data is not an array'); // Additional safety check
        }

        // Use `.find()` to locate the permission with the matching type
        const permission = storedPermissions.find(permission => permission.typeName === featureType);

        // Return features if permission is found, else an empty array
        return permission ? permission.features : [];
    } catch (error) {
        showErrorToast('Error fetching permissions');
        return [];
    }
};

// Utility to check if a specific permission exists
export const hasPermission = (permissions, permissionType, featureName) => {
    // return permissions.some(permission => {
    //     // Check if permission type matches
    //     if (permission.typeName === permissionType) {
    //         // If featureName is provided, check for both typeName and featureName
    //         if (featureName) {
    //             return permission.features.some(feature => feature.featureName === featureName);
    //         }
    //         // If featureName is not provided, only check typeName
            return true;
    //     }
    //     return false;
    // });
};

export const hasFeaturePermission =(permissions,featureName) => {
    return permissions.some(feature => feature.featureName ===featureName);
}