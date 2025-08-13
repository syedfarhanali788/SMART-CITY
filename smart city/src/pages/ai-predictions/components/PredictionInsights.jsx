import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PredictionInsights = ({ type, insights, accuracy }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'growth': return 'TrendingUp';
      case 'decline': return 'TrendingDown';
      case 'stable': return 'Minus';
      case 'seasonal': return 'Calendar';
      case 'peak': return 'BarChart3';
      default: return 'Info';
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'growth': return 'text-success';
      case 'decline': return 'text-error';
      case 'stable': return 'text-muted-foreground';
      case 'seasonal': return 'text-warning';
      case 'peak': return 'text-primary';
      default: return 'text-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Model Accuracy */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-foreground">Model Accuracy</h4>
          <Icon name="Target" size={16} className="text-muted-foreground" />
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Overall Score</span>
            <span className="font-semibold text-foreground">{accuracy?.overall}%</span>
          </div>
          
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-smooth" 
              style={{ width: `${accuracy?.overall}%` }}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Precision:</span>
              <span className="font-medium">{accuracy?.precision}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Recall:</span>
              <span className="font-medium">{accuracy?.recall}%</span>
            </div>
          </div>
        </div>
      </div>
      {/* Key Insights */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Key Insights</h4>
          <Icon name="Lightbulb" size={16} className="text-muted-foreground" />
        </div>
        
        <div className="space-y-3">
          {insights?.map((insight, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-md">
              <Icon 
                name={getInsightIcon(insight?.type)} 
                size={16} 
                className={`mt-0.5 ${getInsightColor(insight?.type)}`} 
              />
              <div className="flex-1">
                <p className="text-sm text-foreground font-medium mb-1">
                  {insight?.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {insight?.description}
                </p>
                {insight?.value && (
                  <p className="text-xs font-medium text-primary mt-1">
                    {insight?.value}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Model Parameters */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Model Parameters</h4>
          <Icon name="Settings" size={16} className="text-muted-foreground" />
        </div>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Algorithm:</span>
            <span className="font-medium text-foreground">LSTM Neural Network</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Training Data:</span>
            <span className="font-medium text-foreground">5 years</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Features:</span>
            <span className="font-medium text-foreground">12 variables</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Last Updated:</span>
            <span className="font-medium text-foreground">2 hours ago</span>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="space-y-2">
        <Button
          variant="default"
          size="sm"
          fullWidth
          iconName="Save"
          iconPosition="left"
        >
          Save Scenario
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="FileText"
          iconPosition="left"
        >
          Generate Report
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          iconName="Share"
          iconPosition="left"
        >
          Share Analysis
        </Button>
      </div>
    </div>
  );
};

export default PredictionInsights;