import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PredictionTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'population',
      label: 'Population Growth',
      icon: 'Users',
      description: 'Demographic forecasting and growth patterns'
    },
    {
      id: 'energy',
      label: 'Energy Demand',
      icon: 'Zap',
      description: 'Electricity consumption predictions'
    },
    {
      id: 'traffic',
      label: 'Traffic Patterns',
      icon: 'Car',
      description: 'Transportation flow analysis'
    }
  ];

  return (
    <div className="border-b border-border bg-card">
      <div className="flex space-x-0 overflow-x-auto">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`
              flex items-center space-x-3 px-6 py-4 border-b-2 transition-smooth min-w-0 flex-shrink-0
              ${activeTab === tab?.id
                ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              }
            `}
          >
            <Icon name={tab?.icon} size={20} />
            <div className="text-left">
              <div className="font-medium">{tab?.label}</div>
              <div className="text-xs opacity-75 hidden sm:block">{tab?.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PredictionTabs;