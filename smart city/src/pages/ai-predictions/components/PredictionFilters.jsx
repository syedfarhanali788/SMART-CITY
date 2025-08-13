import React from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const PredictionFilters = ({ 
  timeHorizon, 
  onTimeHorizonChange, 
  selectedNeighborhood, 
  onNeighborhoodChange,
  onRefreshData,
  onExportData 
}) => {
  const timeHorizonOptions = [
    { value: '1', label: '1 Year' },
    { value: '5', label: '5 Years' },
    { value: '10', label: '10 Years' }
  ];

  const neighborhoodOptions = [
    { value: 'all', label: 'All Neighborhoods' },
    { value: 'downtown', label: 'Downtown District' },
    { value: 'residential', label: 'Residential Areas' },
    { value: 'industrial', label: 'Industrial Zone' },
    { value: 'commercial', label: 'Commercial District' },
    { value: 'suburban', label: 'Suburban Areas' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Filters</span>
          </div>
          
          <Select
            label=""
            placeholder="Select time horizon"
            options={timeHorizonOptions}
            value={timeHorizon}
            onChange={onTimeHorizonChange}
            className="w-full sm:w-40"
          />
          
          <Select
            label=""
            placeholder="Select area"
            options={neighborhoodOptions}
            value={selectedNeighborhood}
            onChange={onNeighborhoodChange}
            className="w-full sm:w-48"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            onClick={onRefreshData}
          >
            Refresh
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={onExportData}
          >
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PredictionFilters;