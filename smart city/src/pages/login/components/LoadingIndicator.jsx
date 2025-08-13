import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingIndicator = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg p-8 shadow-elevation-3 max-w-sm w-full mx-4">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="animate-spin">
              <Icon name="Loader2" size={32} className="text-primary" />
            </div>
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">Authenticating</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Establishing secure connection to Smart City servers...
          </p>
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Shield" size={14} className="text-accent" />
            <span>256-bit SSL Encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingIndicator;