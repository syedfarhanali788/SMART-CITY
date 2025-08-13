import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const pathMap = {
    '/dashboard': { label: 'Dashboard', icon: 'BarChart3' },
    '/data-upload': { label: 'Data Upload', icon: 'Upload' },
    '/ai-predictions': { label: 'AI Predictions', icon: 'Brain' },
    '/interactive-map': { label: 'Interactive Map', icon: 'Map' }
  };

  const currentPath = location?.pathname;
  const currentPage = pathMap?.[currentPath];

  if (!currentPage || currentPath === '/login' || currentPath === '/register') {
    return null;
  }

  const handleHomeClick = () => {
    navigate('/dashboard');
  };

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
      <button
        onClick={handleHomeClick}
        className="flex items-center space-x-1 hover:text-foreground transition-smooth"
      >
        <Icon name="Home" size={16} />
        <span>Home</span>
      </button>
      <Icon name="ChevronRight" size={16} className="text-border" />
      <div className="flex items-center space-x-2 text-foreground font-medium">
        <Icon name={currentPage?.icon} size={16} />
        <span>{currentPage?.label}</span>
      </div>
    </nav>
  );
};

export default Breadcrumb;