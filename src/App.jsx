import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import TicketForm from './pages/TicketForm';
import FeatureType from './components/Security/FeatureType';
import Feature from './components/Security/Feature';
import RolePage from './components/Security/RolePage';
import EditRolePage from './components/Security/EditRole';
import ManageUsers from './components/ManageUsers'; // ✅ added
import ManageExternalOrganization from './components/ManageExternalOrganization';
import ProtectedRoute from './components/ProtectedRoute';
// import RecordForm from './pages/RecordForm.jsx';
import RecordPage from "./pages/RecordPage";

// Inside <Routes>


const App = () => {
  const isLoggedIn = !!localStorage.getItem('token');

  return (
    <Router basename="/ticketing">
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
                <Route path="/ticket-form" element={<TicketForm />} />
{/*                 <Route path="/create-ticket" element={<TicketForm />} /> */}
{/*                 <Route path="/manage-users" element={<ManageUsers />} />  */}{/* ✅ added */}
{/*                 <Route path="/external-orgs" element={<ManageExternalOrganization />} /> */}
                <Route
                  path="/create-ticket"
                  element={
                    <ProtectedRoute allowedRoles={['APP_ADMIN', 'TEAM_LEAD','APPLICANT']}>
                      <TicketForm />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/manage-users"
                  element={
                    <ProtectedRoute allowedRoles={['APP_ADMIN','TEAM_LEAD']}>
                      <ManageUsers />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/external-orgs"
                  element={
                    <ProtectedRoute allowedRoles={['APP_ADMIN','TEAM_LEAD']}>
                      <ManageExternalOrganization />
                    </ProtectedRoute>
                  }
                />
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/feature-type/view" element={<FeatureType />} />
                <Route path="/feature/view" element={<Feature />} />
                <Route path="/role/view" element={<RolePage />} />
                {/* <Route path="/records" element={<RecordForm />} /> */}
                 <Route path="/records" element={<RecordPage />} />
                

                <Route path="/roles/edit/:roleId" element={<EditRolePage />} />
              </Routes>
            </main>
          </div>
        </>
      )}
    </Router>
  );
};

export default App;
