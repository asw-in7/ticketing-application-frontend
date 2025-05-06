import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Required for Toastify styles

// Success Toast
export const showSuccessToast = (message) => {
  toast.success(message, {
    position: "top-right", // Adjust position to top-right
    autoClose: 3000,
    hideProgressBar: false, // Show progress bar
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    className:
      "bg-green-500 text-white text-sm font-medium p-4 rounded-lg shadow-lg",
    bodyClassName: "text-sm",
    progressClassName: "bg-green-200",
  });
};

// Error Toast
export const showErrorToast = (message) => {
  toast.error(message, {
    position: "top-right", // Adjust position to top-right
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    className:
      "bg-red-500 text-white text-sm font-medium p-4 rounded-lg shadow-lg",
    bodyClassName: "text-sm",
    progressClassName: "bg-red-200",
  });
};
