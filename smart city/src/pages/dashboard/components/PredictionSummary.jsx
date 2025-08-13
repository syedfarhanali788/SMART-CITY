import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PredictionSummary = () => {
  const predictions = [
    {
      id: 1,
      type: 'Population Growth',
      value: '+12.5%',
      period: 'Next 5 years',
      confidence: 87,
      trend: 'positive',
      icon: 'Users',
      color: 'text-success'
    },
    {
      id: 2,
      type: 'Energy Demand',
      value: '+8.3%',
      period: 'Next 2 years',
      confidence: 92,
      trend: 'positive',
      icon: 'Zap',
      color: 'text-warning'
    },
    {
      id: 3,
      type: 'Traffic Load',
      value: '+15.7%',
      period: 'Next 3 years',
      confidence: 78,
      trend: 'negative',
      icon: 'Car',
      color: 'text-error'
    }
  ];

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-elevation-1">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">AI Predictions</h3>
        <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
          Refresh
        </Button>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {predictions?.map((prediction) => (
            <div key={prediction?.id} className="p-4 rounded-lg bg-muted/30 border border-border">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name={prediction?.icon} size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{prediction?.type}</span>
                </div>
                <span className={`text-sm font-semibold ${prediction?.color}`}>
                  {prediction?.value}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{prediction?.period}</span>
                <div className="flex items-center space-x-1">
                  <span>Confidence:</span>
                  <span className={`font-medium ${getConfidenceColor(prediction?.confidence)}`}>
                    {prediction?.confidence}%
                  </span>
                </div>
              </div>
              
              <div className="mt-2">
                <div className="w-full bg-border rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full ${
                      prediction?.confidence >= 90 ? 'bg-success' :
                      prediction?.confidence >= 70 ? 'bg-warning' : 'bg-error'
                    }`}
                    style={{ width: `${prediction?.confidence}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border">
          <Button
            variant="primary"
            fullWidth
            iconName="Brain"
            iconPosition="left"
            onClick={() => {
              // Navigate to AI predictions page
              window.location.href = '/ai-predictions';
            }}
          >
            View All Predictions
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PredictionSummary;