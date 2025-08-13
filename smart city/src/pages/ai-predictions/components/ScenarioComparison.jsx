import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScenarioComparison = ({ scenarios, onAddScenario, onRemoveScenario }) => {
  const [selectedScenarios, setSelectedScenarios] = useState(['current', 'optimistic']);

  const comparisonData = [
    {
      category: '2025',
      current: 125000,
      optimistic: 135000,
      pessimistic: 115000
    },
    {
      category: '2027',
      current: 140000,
      optimistic: 165000,
      pessimistic: 125000
    },
    {
      category: '2030',
      current: 160000,
      optimistic: 200000,
      pessimistic: 135000
    }
  ];

  const scenarioColors = {
    current: '#2563EB',
    optimistic: '#059669',
    pessimistic: '#DC2626'
  };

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
              <span className="text-muted-foreground capitalize">{entry?.dataKey}:</span>
              <span className="font-medium text-foreground">
                {(entry?.value / 1000)?.toFixed(0)}K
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
          <h3 className="text-lg font-semibold text-foreground">Scenario Comparison</h3>
          <p className="text-sm text-muted-foreground">
            Compare different prediction scenarios side by side
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          onClick={onAddScenario}
        >
          Add Scenario
        </Button>
      </div>
      {/* Scenario Selection */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.keys(scenarioColors)?.map((scenario) => (
          <button
            key={scenario}
            onClick={() => {
              if (selectedScenarios?.includes(scenario)) {
                setSelectedScenarios(selectedScenarios?.filter(s => s !== scenario));
              } else {
                setSelectedScenarios([...selectedScenarios, scenario]);
              }
            }}
            className={`
              flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth
              ${selectedScenarios?.includes(scenario)
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }
            `}
          >
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: scenarioColors?.[scenario] }}
            />
            <span className="capitalize">{scenario}</span>
            {selectedScenarios?.includes(scenario) && (
              <Icon name="Check" size={14} />
            )}
          </button>
        ))}
      </div>
      {/* Comparison Chart */}
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comparisonData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="category" 
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748B"
              fontSize={12}
              tickFormatter={(value) => `${(value / 1000)?.toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {selectedScenarios?.map((scenario) => (
              <Bar
                key={scenario}
                dataKey={scenario}
                fill={scenarioColors?.[scenario]}
                name={scenario?.charAt(0)?.toUpperCase() + scenario?.slice(1)}
                radius={[2, 2, 0, 0]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* Scenario Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(scenarioColors)?.map(([scenario, color]) => (
          <div key={scenario} className="p-4 bg-muted/50 rounded-md">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="font-medium text-foreground capitalize">{scenario}</span>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Growth Rate:</span>
                <span className="font-medium text-foreground">
                  {scenario === 'optimistic' ? '+4.2%' : scenario === 'pessimistic' ? '+1.8%' : '+2.8%'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">2030 Target:</span>
                <span className="font-medium text-foreground">
                  {scenario === 'optimistic' ? '200K' : scenario === 'pessimistic' ? '135K' : '160K'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Confidence:</span>
                <span className="font-medium text-foreground">
                  {scenario === 'optimistic' ? '72%' : scenario === 'pessimistic' ? '68%' : '85%'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScenarioComparison;