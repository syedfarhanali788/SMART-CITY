import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import SecurityBadges from './components/SecurityBadges';
import BackgroundOverlay from './components/BackgroundOverlay';
import LoadingIndicator from './components/LoadingIndicator';

const Login = () => {
  const navigate = useNavigate();
  const [showLoadingIndicator, setShowLoadingIndicator] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/dashboard');
    }

    // Set document title
    document.title = 'Login - Smart City Planner';
  }, [navigate]);

  return (
    <>
      <BackgroundOverlay />
      <LoadingIndicator isVisible={showLoadingIndicator} />
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Main Login Form */}
          <LoginForm />
          
          {/* Security Trust Badges */}
          <SecurityBadges />
          
          {/* Footer Information */}
          <div className="text-center mt-8 space-y-2">
            <p className="text-xs text-muted-foreground">
              Smart City Planner v2.1.0 | Secure Municipal Platform
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} Smart City Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;