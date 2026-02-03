<<<<<<< HEAD
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './hooks/useAuth';
import { useTheme } from './hooks/useTheme';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import RoleDashboard from './pages/Dashboard/RoleDashboard';
import NetworkManager from './pages/Networks/NetworkManager';
import DeviceManager from './pages/Devices/DeviceManager';
import NetworkMonitor from './pages/Monitoring/NetworkMonitor';
import SecurityCenter from './pages/Security/SecurityCenter';
import UserManagement from './pages/Admin/UserManagement';
import ProfilePage from './pages/Profile/ProfilePage';
import AccessPointManager from './pages/AccessPoints/AccessPointManager';
import SettingsPage from './pages/Settings/SettingsPage';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import FeedbackManager from './pages/Feedback/FeedbackManager';
import LandingPage from './pages/Home/LandingPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1
    }
  }
});

const ProtectedRoute = ({ children, roles }) => {
  const { isAuthenticated, hasRole, user } = useAuth();
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 100);
    return () => clearTimeout(timer);
  }, [user]);
  
  if (loading && !user) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (roles && !hasRole(roles)) {
    return <Navigate to="/403" replace />;
  }
  
  return children;
};



function App() {
  const { checkAuth } = useAuth();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    checkAuth().finally(() => setAuthChecked(true));
  }, []);
  
  if (!authChecked) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <RoleDashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/networks"
            element={
              <ProtectedRoute roles={['ADMIN', 'NETWORK_MANAGER', 'IT_SUPPORT']}>
                <NetworkManager />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/devices"
            element={
              <ProtectedRoute roles={['ADMIN', 'NETWORK_MANAGER', 'IT_SUPPORT']}>
                <DeviceManager />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/monitoring"
            element={
              <ProtectedRoute roles={['ADMIN', 'NETWORK_MANAGER', 'IT_SUPPORT', 'NETWORK_TECH']}>
                <NetworkMonitor />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/security"
            element={
              <ProtectedRoute roles={['ADMIN', 'SECURITY_OFFICER']}>
                <SecurityCenter />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <UserManagement />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/accesspoints"
            element={
              <ProtectedRoute roles={['ADMIN', 'NETWORK_MANAGER', 'IT_SUPPORT']}>
                <AccessPointManager />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/settings"
            element={
              <ProtectedRoute roles={['ADMIN', 'NETWORK_MANAGER']}>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/analytics"
            element={
              <ProtectedRoute roles={['ADMIN', 'NETWORK_MANAGER']}>
                <AnalyticsPage />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/feedback"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <FeedbackManager />
              </ProtectedRoute>
            }
          />
          
          <Route path="/" element={<LandingPage />} />
          <Route path="/403" element={<div className="flex items-center justify-center h-screen"><h1 className="text-2xl">403 - Access Denied</h1></div>} />
          <Route path="*" element={<div className="flex items-center justify-center h-screen"><h1 className="text-2xl">404 - Page Not Found</h1></div>} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
=======
import React, { useEffect, useState } from "react";
import { fetchAllNetworks, addNetwork, fetchByType, deleteNetwork } from "./services/api";
import AddNetwork from "./components/AddNetwork";
import NetworkList from "./components/NetworkList";
import "./App.css";

function App() {
    const [networks, setNetworks] = useState([]);
    const [filterType, setFilterType] = useState("All");

    const fetchNetworks = async () => {
        if (filterType === "All") {
            const data = await fetchAllNetworks();
            setNetworks(data);
        } else {
            const data = await fetchByType(filterType);
            setNetworks(data);
        }
    };

    useEffect(() => {
        fetchNetworks();
    }, [filterType]);

    const handleAdd = async (network) => {
        await addNetwork(network);
        fetchNetworks();
    };

    const handleDelete = async (id) => {
        await deleteNetwork(id);
        fetchNetworks();
    };

    const handleFilterClick = (type) => {
        setFilterType(type);
    };

    return (
        <div className="App">
            <h1>WiFi Network Management</h1>
            
            <div>
                <button onClick={() => handleFilterClick("All")}>All</button>
                <button onClick={() => handleFilterClick("Public")}>Public</button>
                <button onClick={() => handleFilterClick("Private")}>Private</button>
                <button onClick={() => handleFilterClick("Enterprise")}>Enterprise</button>
            </div>

            <AddNetwork onAdd={handleAdd} />
            <NetworkList networks={networks} onDelete={handleDelete} />
        </div>
    );
>>>>>>> 11c67140ea7d73452a73773b9f18b997b3b2761f
}

export default App;