import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './Components/styles.css';
import { UserProvider } from './Components/UserContext';
import Home from './Components/Home';
import CitizenLogin from './Components/CitizenLogin';
import ComplaintSubmission from './Components/ComplaintSubmission';
import ComplaintTracker from './Components/ComplaintTracker';
import LeaderboardBadges from './Components/LeaderboardBadges';
import ComplaintDetails from './Components/ComplaintDetails';
import MyComplaints from './Components/MyComplaints';
import ProfileSettings from './Components/ProfileSettings';
import HelpSupport from './Components/HelpSupport';
import AuthorityDashboard from './Components/AuthorityDashboard';
import AuthorityDashboardNew from './Components/AuthorityDashboardNew';
import CitizenDashboard from './Components/CitizenDashboard';
import CitizenDashboardLayout from './Components/CitizenDashboardLayout';
import AuthorityDashboardLayout from './Components/AuthorityDashboardLayout';
import ProtectedRoute from './Components/ProtectedRoute';
import Register from './Components/Register';

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          {/* Public pages without sidebar/topbar */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<CitizenLogin />} />
          <Route path="/register" element={<Register />} />

          {/* Citizen routes with citizen layout */}
          <Route element={<CitizenDashboardLayout />}>
            <Route path="/citizen/dashboard" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <CitizenDashboard />
              </ProtectedRoute>
            } />
            <Route path="/citizen/report" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <ComplaintSubmission />
              </ProtectedRoute>
            } />
            <Route path="/citizen/track" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <ComplaintTracker />
              </ProtectedRoute>
            } />
            <Route path="/citizen/leaderboard" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <LeaderboardBadges />
              </ProtectedRoute>
            } />
            <Route path="/citizen/ticket/:id" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <ComplaintDetails />
              </ProtectedRoute>
            } />
            <Route path="/citizen/history" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <MyComplaints />
              </ProtectedRoute>
            } />
            <Route path="/citizen/profile" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <ProfileSettings />
              </ProtectedRoute>
            } />
            <Route path="/citizen/help" element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <HelpSupport />
              </ProtectedRoute>
            } />
          </Route>

          {/* Authority routes with authority layout */}
          <Route element={<AuthorityDashboardLayout />}>
            <Route path="/authority/dashboard" element={
              <ProtectedRoute allowedRoles={['authority']}>
                <AuthorityDashboardNew />
              </ProtectedRoute>
            } />
            <Route path="/authority/leaderboard" element={
              <ProtectedRoute allowedRoles={['authority']}>
                <LeaderboardBadges />
              </ProtectedRoute>
            } />
            <Route path="/authority/profile" element={
              <ProtectedRoute allowedRoles={['authority']}>
                <ProfileSettings />
              </ProtectedRoute>
            } />
            <Route path="/authority/help" element={
              <ProtectedRoute allowedRoles={['authority']}>
                <HelpSupport />
              </ProtectedRoute>
            } />
          </Route>

          {/* Legacy routes for backward compatibility */}
          <Route path="/dashboard" element={<Navigate to="/citizen/dashboard" replace />} />
          <Route path="/authority" element={<Navigate to="/authority/dashboard" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
