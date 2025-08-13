import React
import samplePredictions from '../../data/samplePredictions.json', { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import PredictionTabs from './components/PredictionTabs';
import PredictionChart from './components/PredictionChart';
import PredictionFilters from './components/PredictionFilters';
import PredictionInsights from './components/PredictionInsights';
import ScenarioComparison from './components/ScenarioComparison';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AIPredictions = () => {
  const [predictions, setPredictions] = React.useState(samplePredictions.predictions);
  const [activeTab, setActiveTab] = useState('population');
  const [timeHorizon, setTimeHorizon] = useState('5');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data for different prediction types
  const mockData = {
    population: [
      { year: '2020', population: 95000, predicted: null },
      { year: '2021', population: 98000, predicted: null },
      { year: '2022', population: 102000, predicted: null },
      { year: '2023', population: 106000, predicted: null },
      { year: '2024', population: 110000, predicted: 112000 },
      { year: '2025', population: null, predicted: 118000 },
      { year: '2026', population: null, predicted: 125000 },
      { year: '2027', population: null, predicted: 132000 },
      { year: '2028', population: null, predicted: 140000 },
      { year: '2029', population: null, predicted: 148000 }
    ],
    energy: [
      { year: '2020', demand: 450, predicted: null },
      { year: '2021', demand: 465, predicted: null },
      { year: '2022', demand: 480, predicted: null },
      { year: '2023', demand: 495, predicted: null },
      { year: '2024', demand: 510, predicted: 515 },
      { year: '2025', demand: null, predicted: 535 },
      { year: '2026', demand: null, predicted: 560 },
      { year: '2027', demand: null, predicted: 585 },
      { year: '2028', demand: null, predicted: 615 },
      { year: '2029', demand: null, predicted: 645 }
    ],
    traffic: [
      { year: '2020', volume: 85000, predicted: null },
      { year: '2021', volume: 88000, predicted: null },
      { year: '2022', volume: 92000, predicted: null },
      { year: '2023', volume: 96000, predicted: null },
      { year: '2024', volume: 100000, predicted: 102000 },
      { year: '2025', volume: null, predicted: 108000 },
      { year: '2026', volume: null, predicted: 115000 },
      { year: '2027', volume: null, predicted: 122000 },
      { year: '2028', volume: null, predicted: 130000 },
      { year: '2029', volume: null, predicted: 138000 }
    ]
  };

  const mockInsights = {
    population: [
      {
        type: 'growth',
        title: 'Steady Growth Pattern',
        description: 'Population is expected to grow at 3.2% annually over the next 5 years.',
        value: '+48,000 residents by 2029'
      },
      {
        type: 'seasonal',
        title: 'Migration Trends',
        description: 'Higher growth rates expected in Q2 and Q3 due to job market expansion.',
        value: 'Peak: Summer months'
      },
      {
        type: 'peak',
        title: 'Housing Demand',
        description: 'Residential infrastructure will need 15% capacity increase by 2027.',
        value: '2,400 new housing units needed'
      }
    ],
    energy: [
      {
        type: 'growth',
        title: 'Increasing Demand',
        description: 'Energy consumption growing at 4.8% annually due to urbanization.',
        value: '+135 MW by 2029'
      },
      {
        type: 'peak',
        title: 'Summer Peak Load',
        description: 'Highest demand expected during summer months due to cooling needs.',
        value: '720 MW peak demand'
      },
      {
        type: 'stable',
        title: 'Grid Stability',
        description: 'Current infrastructure can handle projected load until 2026.',
        value: '92% capacity utilization'
      }
    ],
    traffic: [
      {
        type: 'growth',
        title: 'Traffic Volume Increase',
        description: 'Vehicle count growing at 3.8% annually with urban expansion.',
        value: '+38,000 vehicles/hour by 2029'
      },
      {
        type: 'peak',
        title: 'Rush Hour Congestion',
        description: 'Peak traffic hours showing 25% increase in congestion levels.',
        value: '7-9 AM, 5-7 PM critical'
      },
      {
        type: 'decline',
        title: 'Public Transit Impact',
        description: 'New metro line expected to reduce traffic by 12% in downtown area.',
        value: '-15,000 vehicles/day'
      }
    ]
  };

  const mockAccuracy = {
    population: { overall: 87, precision: 89, recall: 85 },
    energy: { overall: 82, precision: 84, recall: 80 },
    traffic: { overall: 79, precision: 81, recall: 77 }
  };

  const handleRefreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 2000);
  };

  const handleExportData = () => {
    // Mock export functionality
    const dataToExport = {
      type: activeTab,
      timeHorizon,
      neighborhood: selectedNeighborhood,
      data: mockData?.[activeTab],
      insights: mockInsights?.[activeTab],
      accuracy: mockAccuracy?.[activeTab],
      exportedAt: new Date()?.toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTab}-predictions-${timeHorizon}year.json`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleAddScenario = () => {
    // Mock add scenario functionality
    console.log('Adding new scenario...');
  };

  const handleRemoveScenario = (scenarioId) => {
    // Mock remove scenario functionality
    console.log('Removing scenario:', scenarioId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">AI Predictions</h1>
              <p className="text-muted-foreground">
                Machine learning forecasts for population growth, energy demand, and traffic patterns
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Last updated: {lastUpdated?.toLocaleTimeString()}</span>
              </div>
              
              {isLoading && (
                <div className="flex items-center space-x-2 text-sm text-primary">
                  <Icon name="RefreshCw" size={16} className="animate-spin" />
                  <span>Updating predictions...</span>
                </div>
              )}
            </div>
          </div>

          {/* Prediction Tabs */}
          <PredictionTabs activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Filters */}
          <div className="mt-6">
            <PredictionFilters
              timeHorizon={timeHorizon}
              onTimeHorizonChange={setTimeHorizon}
              selectedNeighborhood={selectedNeighborhood}
              onNeighborhoodChange={setSelectedNeighborhood}
              onRefreshData={handleRefreshData}
              onExportData={handleExportData}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Left Panel - Charts (70% width on desktop) */}
            <div className="xl:col-span-3 space-y-6">
              <PredictionChart
                data={mockData?.[activeTab]}
                type={activeTab}
                timeHorizon={timeHorizon}
              />
              
              {/* Scenario Comparison - Desktop only */}
              <div className="hidden lg:block">
                <ScenarioComparison
                  scenarios={['current', 'optimistic', 'pessimistic']}
                  onAddScenario={handleAddScenario}
                  onRemoveScenario={handleRemoveScenario}
                />
              </div>
            </div>

            {/* Right Panel - Insights (30% width on desktop) */}
            <div className="xl:col-span-1">
              <PredictionInsights
                type={activeTab}
                insights={mockInsights?.[activeTab]}
                accuracy={mockAccuracy?.[activeTab]}
              />
            </div>
          </div>

          {/* Mobile Scenario Comparison */}
          <div className="lg:hidden mt-6">
            <ScenarioComparison
              scenarios={['current', 'optimistic', 'pessimistic']}
              onAddScenario={handleAddScenario}
              onRemoveScenario={handleRemoveScenario}
            />
          </div>

          {/* Action Bar */}
          <div className="mt-8 p-4 bg-card border border-border rounded-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Info" size={16} />
                <span>
                  Predictions are based on historical data and current trends. 
                  Accuracy may vary based on external factors.
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Settings"
                  iconPosition="left"
                >
                  Model Settings
                </Button>
                
                <Button
                  variant="default"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  onClick={handleExportData}
                >
                  Export Report
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIPredictions;