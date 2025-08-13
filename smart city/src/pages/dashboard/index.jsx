import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MetricCard from './components/MetricCard';
import ChartContainer from './components/ChartContainer';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import PredictionSummary from './components/PredictionSummary';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Mock data for metrics
  const metrics = [
    {
      title: 'Total Population',
      value: 2847392,
      unit: 'residents',
      change: '+2.3%',
      changeType: 'positive',
      icon: 'Users',
      color: 'bg-primary'
    },
    {
      title: 'Energy Usage',
      value: 1247,
      unit: 'GWh/month',
      change: '+5.7%',
      changeType: 'negative',
      icon: 'Zap',
      color: 'bg-warning'
    },
    {
      title: 'Water Consumption',
      value: 892,
      unit: 'ML/day',
      change: '-1.2%',
      changeType: 'positive',
      icon: 'Droplets',
      color: 'bg-accent'
    },
    {
      title: 'Traffic Congestion',
      value: 73,
      unit: '% avg delay',
      change: '+8.4%',
      changeType: 'negative',
      icon: 'Car',
      color: 'bg-error'
    }
  ];

  // Mock data for charts
  const populationData = [
    { name: 'Jan', value: 2780000 },
    { name: 'Feb', value: 2795000 },
    { name: 'Mar', value: 2810000 },
    { name: 'Apr', value: 2825000 },
    { name: 'May', value: 2835000 },
    { name: 'Jun', value: 2847392 }
  ];

  const energyData = [
    { name: 'Jan', value: 1180 },
    { name: 'Feb', value: 1195 },
    { name: 'Mar', value: 1210 },
    { name: 'Apr', value: 1225 },
    { name: 'May', value: 1235 },
    { name: 'Jun', value: 1247 }
  ];

  const trafficData = [
    { name: 'Mon', value: 68 },
    { name: 'Tue', value: 71 },
    { name: 'Wed', value: 74 },
    { name: 'Thu', value: 76 },
    { name: 'Fri', value: 79 },
    { name: 'Sat', value: 65 },
    { name: 'Sun', value: 58 }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-center h-96">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-muted-foreground">Loading dashboard...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, John Smith
            </h1>
            <p className="text-muted-foreground">
              Here's what's happening with your city planning projects today.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics?.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                unit={metric?.unit}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Charts Section */}
            <div className="lg:col-span-2 space-y-8">
              <ChartContainer
                title="Population Growth Trend"
                data={populationData}
                type="area"
                dataKey="value"
                color="#2563EB"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ChartContainer
                  title="Energy Consumption"
                  data={energyData}
                  type="line"
                  dataKey="value"
                  color="#F59E0B"
                />
                
                <ChartContainer
                  title="Weekly Traffic Pattern"
                  data={trafficData}
                  type="bar"
                  dataKey="value"
                  color="#DC2626"
                />
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              <QuickActions />
              <PredictionSummary />
              <ActivityFeed />
            </div>
          </div>

          {/* Footer Stats */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-2xl font-bold text-primary mb-1">47</div>
                <div className="text-sm text-muted-foreground">Active Projects</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-success mb-1">12</div>
                <div className="text-sm text-muted-foreground">Completed This Month</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-warning mb-1">8</div>
                <div className="text-sm text-muted-foreground">Pending Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;