import React from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const PredictionChart = ({ data, type, timeHorizon }) => {
  const getChartConfig = () => {
    switch (type) {
      case 'population':
        return {
          title: 'Population Growth Forecast',
          dataKey: 'population',
          predictedKey: 'predicted',
          color: '#2563EB',
          predictedColor: '#059669',
          unit: 'people',
          format: (value) => `${(value / 1000)?.toFixed(1)}K`
        };
      case 'energy':
        return {
          title: 'Energy Demand Prediction',
          dataKey: 'demand',
          predictedKey: 'predicted',
          color: '#F59E0B',
          predictedColor: '#DC2626',
          unit: 'MW',
          format: (value) => `${value} MW`
        };
      case 'traffic':
        return {
          title: 'Traffic Flow Analysis',
          dataKey: 'volume',
          predictedKey: 'predicted',
          color: '#7C3AED',
          predictedColor: '#059669',
          unit: 'vehicles/hour',
          format: (value) => `${(value / 1000)?.toFixed(1)}K`
        };
      default:
        return {
          title: 'Prediction Chart',
          dataKey: 'value',
          predictedKey: 'predicted',
          color: '#2563EB',
          predictedColor: '#059669',
          unit: '',
          format: (value) => value
        };
    }
  };

  const config = getChartConfig();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-md shadow-elevation-2 p-3">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-foreground">
                {config?.format(entry?.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{config?.title}</h3>
          <p className="text-sm text-muted-foreground">
            {timeHorizon}-year forecast with confidence intervals
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="TrendingUp" size={16} />
          <span>AI Model v2.1</span>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id={`gradient-${type}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={config?.color} stopOpacity={0.1}/>
                <stop offset="95%" stopColor={config?.color} stopOpacity={0}/>
              </linearGradient>
              <linearGradient id={`predicted-gradient-${type}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={config?.predictedColor} stopOpacity={0.1}/>
                <stop offset="95%" stopColor={config?.predictedColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="year" 
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748B"
              fontSize={12}
              tickFormatter={config?.format}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey={config?.dataKey}
              stroke={config?.color}
              strokeWidth={2}
              fill={`url(#gradient-${type})`}
              name="Historical Data"
            />
            <Area
              type="monotone"
              dataKey={config?.predictedKey}
              stroke={config?.predictedColor}
              strokeWidth={2}
              strokeDasharray="5 5"
              fill={`url(#predicted-gradient-${type})`}
              name="AI Prediction"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: config?.color }} />
            <span className="text-muted-foreground">Historical</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: config?.predictedColor, backgroundColor: 'transparent' }} />
            <span className="text-muted-foreground">Predicted</span>
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          Last updated: {new Date()?.toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default PredictionChart;