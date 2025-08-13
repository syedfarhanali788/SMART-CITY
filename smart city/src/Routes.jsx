import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Login from './pages/login';
import InteractiveMap from './pages/interactive-map';
import AIPredictions from './pages/ai-predictions';
import DataUpload from './pages/data-upload';
import Dashboard from './pages/dashboard';
import Register from './pages/register';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const user = typeof window !== 'undefined' ? window.localStorage.getItem('user') : null;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/interactive-map" element={<ProtectedRoute><InteractiveMap /></ProtectedRoute>} />
        <Route path="/ai-predictions" element={<ProtectedRoute><AIPredictions /></ProtectedRoute>} />
        <Route path="/data-upload" element={<ProtectedRoute><DataUpload /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
