import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import UserSignup from './components/Auth/UserSignup';
import StoreOwnerSignup from './components/Auth/StoreOwnerSignup';
import UserDashboard from './components/Dashboard/UserDashboard';
import StoreOwnerDashboard from './components/Dashboard/StoreOwnerDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';
import Header from './components/common/Header';

function AppContent() {
  const { user } = useAuth();

  return (
    <Router>
      <div className="App" style={styles.app}>
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup/user" element={<UserSignup />} />
          <Route path="/signup/store-owner" element={<StoreOwnerSignup />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard/user" element={
            <ProtectedRoute allowedRoles={['user']}>
              <UserDashboard />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/store-owner" element={
            <ProtectedRoute allowedRoles={['store_owner']}>
              <StoreOwnerDashboard />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

const styles = {
  app: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  }
};

export default App;