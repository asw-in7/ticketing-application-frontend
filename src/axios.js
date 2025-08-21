import axios from 'axios';
import { toast } from 'react-toastify';

const axiosInstance = axios.create({
  baseURL: 'http://61.0.248.78/ticketing/api',
  timeout: 10000,
  withCredentials: true, // Ensure cookies are sent with requests
  // headers: {
  //   "Content-Type": "application/json",
  // },
});

// const axiosLoginInstance = axios.create({
//   baseURL: process.env.REACT_APP_API_URL,
//   timeout: 10000,
//   withCredentials: false, // Do not send cookies
// });

// Error response interceptor
    axiosInstance.interceptors.response.use(
      (response) => response, 
      (error) => {
        console.log("Axios Error:", error); // Debugging
        
        if (error.response) {
          console.log("Error Response:", error.response);
          const { status, data } = error.response;
    
          if (status === 403 || status === 401) {
            // toast.error("Unauthorized: Please login again.", {
            //   position: "top-right",
            // });
    
            // setTimeout(() => {
            //   window.location.href = "/";
            // }, 3000);
          }
      // Handle Bad Request errors
      else if (status === 400) {
        toast.error(
          `${data.errorCode} - ${data.errorMessage} - ${data.errorDetail}`,
          {
            position: 'top-right',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          }
        );
      }
      // Handle Internal Server Error
      else if (status === 500) {
        toast.error('Unknown Error', {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }
    }
    return Promise.reject(error);
  }
);


export {  axiosInstance };
