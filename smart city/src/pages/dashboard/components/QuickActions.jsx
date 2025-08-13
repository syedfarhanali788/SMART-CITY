import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      id: 1,
      title: 'Upload Data',
      description: 'Import CSV files with city statistics',
      icon: 'Upload',
      color: 'bg-primary',
      route: '/data-upload'
    },
    {
      id: 2,
      title: 'AI Predictions',
      description: 'Generate forecasts and insights',
      icon: 'Brain',
      color: 'bg-accent',
      route: '/ai-predictions'
    },
    {
      id: 3,
      title: 'Interactive Map',
      description: 'Visualize facilities and resources',
      icon: 'Map',
      color: 'bg-success',
      route: '/interactive-map'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {actions?.map((action) => (
            <button
              key={action?.id}
              onClick={() => navigate(action?.route)}
              className="w-full flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary hover:bg-muted/50 transition-smooth group"
            >
              <div className={`w-10 h-10 rounded-lg ${action?.color} flex items-center justify-center group-hover:scale-105 transition-smooth`}>
                <Icon name={action?.icon} size={20} color="white" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-smooth">
                  {action?.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {action?.description}
                </p>
              </div>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground group-hover:text-primary transition-smooth" />
            </button>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border">
          <Button
            variant="outline"
            fullWidth
            iconName="FileText"
            iconPosition="left"
            onClick={() => {
              // Generate report functionality
              console.log('Generating report...');
            }}
          >
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;