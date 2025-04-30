import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import TicketForm from './pages/TicketForm';

const App = () => {
  const isLoggedIn = !!localStorage.getItem('token');

  return (
    <Router>
      {!isLoggedIn ? (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        <>
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 p-6 bg-gray-50 min-h-screen">
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/create-ticket" element={<TicketForm />} />
                <Route path="/" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>
        </>
      )}
    </Router>
  );
};

export default App;
