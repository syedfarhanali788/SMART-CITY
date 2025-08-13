import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FacilityPopup = ({ facility, isOpen, onClose, position }) => {
  if (!isOpen || !facility) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-1010"
        onClick={onClose}
      />
      {/* Popup */}
      <div 
        className="fixed z-1020 bg-card border border-border rounded-lg shadow-elevation-3 w-80 max-w-[90vw]"
        style={{
          left: Math.min(position?.x || 0, window.innerWidth - 320),
          top: Math.min(position?.y || 0, window.innerHeight - 400),
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-4 border-b border-border">
          <div className="flex items-start space-x-3">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: facility?.color }}
            >
              <Icon name={facility?.icon} size={20} color="white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-foreground truncate">{facility?.name}</h3>
              <p className="text-sm text-muted-foreground">{facility?.type}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            iconSize={16}
            className="flex-shrink-0"
          />
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Address */}
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="MapPin" size={16} className="text-muted-foreground" />
              <h4 className="text-sm font-medium text-foreground">Location</h4>
            </div>
            <p className="text-sm text-muted-foreground pl-6">{facility?.address}</p>
          </div>

          {/* Utilization */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="Activity" size={16} className="text-muted-foreground" />
                <h4 className="text-sm font-medium text-foreground">Capacity Utilization</h4>
              </div>
              <span className="text-sm font-medium text-foreground">{facility?.utilization}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  facility?.utilization >= 90 ? 'bg-error' :
                  facility?.utilization >= 75 ? 'bg-warning': 'bg-success'
                }`}
                style={{ width: `${facility?.utilization}%` }}
              />
            </div>
          </div>

          {/* Statistics */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="BarChart3" size={16} className="text-muted-foreground" />
              <h4 className="text-sm font-medium text-foreground">Key Statistics</h4>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {facility?.stats?.map((stat, index) => (
                <div key={index} className="bg-muted rounded-md p-3 text-center">
                  <div className="text-lg font-semibold text-foreground">{stat?.value}</div>
                  <div className="text-xs text-muted-foreground">{stat?.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Status Indicators */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-muted-foreground" />
              <h4 className="text-sm font-medium text-foreground">Status</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success text-success-foreground">
                <Icon name="Circle" size={8} className="mr-1" />
                Operational
              </span>
              {facility?.utilization >= 85 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-warning text-warning-foreground">
                  <Icon name="AlertTriangle" size={8} className="mr-1" />
                  High Demand
                </span>
              )}
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                <Icon name="Clock" size={8} className="mr-1" />
                Last Updated: 2 hrs ago
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2 p-4 border-t border-border">
          <Button variant="outline" size="sm" fullWidth iconName="Navigation">
            Get Directions
          </Button>
          <Button variant="default" size="sm" fullWidth iconName="ExternalLink">
            View Details
          </Button>
        </div>

        {/* Arrow pointer */}
        <div 
          className="absolute w-3 h-3 bg-card border-l border-b border-border transform rotate-45"
          style={{
            left: '20px',
            bottom: '-6px',
          }}
        />
      </div>
    </>
  );
};

export default FacilityPopup;