import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'data_upload',
      title: 'Population Data Updated',
      description: 'New census data uploaded for District 5',
      timestamp: '2 hours ago',
      icon: 'Upload',
      color: 'bg-primary'
    },
    {
      id: 2,
      type: 'prediction',
      title: 'AI Prediction Generated',
      description: 'Traffic congestion forecast for next quarter',
      timestamp: '4 hours ago',
      icon: 'Brain',
      color: 'bg-accent'
    },
    {
      id: 3,
      type: 'facility',
      title: 'Hospital Location Suggested',
      description: 'Optimal placement identified in North Zone',
      timestamp: '6 hours ago',
      icon: 'MapPin',
      color: 'bg-success'
    },
    {
      id: 4,
      type: 'report',
      title: 'Monthly Report Generated',
      description: 'Infrastructure utilization summary',
      timestamp: '1 day ago',
      icon: 'FileText',
      color: 'bg-warning'
    },
    {
      id: 5,
      type: 'alert',
      title: 'Energy Usage Alert',
      description: 'Consumption exceeded threshold in Zone 3',
      timestamp: '2 days ago',
      icon: 'AlertTriangle',
      color: 'bg-error'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border shadow-elevation-1">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <button className="text-sm text-primary hover:text-primary/80 transition-smooth">
          View All
        </button>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities?.map((activity) => (
            <div key={activity?.id} className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-full ${activity?.color} flex items-center justify-center flex-shrink-0`}>
                <Icon name={activity?.icon} size={16} color="white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {activity?.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity?.description}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity?.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;