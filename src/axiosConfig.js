import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://61.0.248.78/ticketing/api',
  withCredentials: true, // or the URL where your backend is running
});

export default instance;
