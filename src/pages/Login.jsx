import React, { useState } from 'react';
import axios from '../axiosConfig'; // ⬅️ your configured axios instance
import ReCAPTCHA from 'react-google-recaptcha';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [captchaToken, setCaptchaToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!captchaToken) {
      alert('Please complete the reCAPTCHA');
      return;
    }

    try {
      // send credentials & captchaToken to backend
      const response = await axios.post('/auth/login', { 
        ...credentials, 
            recaptchaToken: captchaToken 
          });
      localStorage.setItem('token', response.data.token);
      window.location.href = '/ticketing/dashboard'; // or use navigate
    } catch (error) {
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 shadow-lg rounded-md w-full max-w-md"
      >
        <h2 className="text-3xl font-semibold text-blue-600 mb-6 text-center">KTU Ticket Login</h2>

        <label className="block mb-2 text-gray-700 text-lg">Username</label>
        <input
          type="email"
          placeholder="Enter your username"
          value={credentials.username}
          onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          className="mb-4 w-full border border-blue-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg bg-white text-gray-900"
          required
        />

        <label className="block mb-2 text-gray-700 text-lg">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={credentials.password}
          onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          className="mb-4 w-full border border-blue-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg bg-white text-gray-900"
          required
        />

        {/* reCAPTCHA */}
        <ReCAPTCHA
          sitekey="6LfajXorAAAAALVC22IbJtizo9l1SchjIv8JWmbT"
          onChange={(token) => setCaptchaToken(token)}
          className="mb-6"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
