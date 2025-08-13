import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UploadGuidelines = () => {
  const downloadTemplate = (type) => {
    const templates = {
      population: `Year,Population,Growth_Rate,Age_0_14,Age_15_64,Age_65_Plus
2020,1250000,2.1,18.5,68.2,13.3
2021,1276250,2.1,18.3,68.4,13.3
2022,1302936,2.1,18.1,68.6,13.3`,
      electricity: `Date,Residential_Usage,Commercial_Usage,Industrial_Usage,Peak_Demand
2023-01-01,45000,32000,78000,155000
2023-01-02,43000,30000,75000,148000
2023-01-03,47000,34000,80000,161000`,
      traffic: `Date,Location,Vehicle_Count,Average_Speed,Congestion_Level
2023-01-01,Main_Street,1250,35,Medium
2023-01-01,Highway_101,2100,65,Low
2023-01-01,Downtown_Ave,1800,25,High`
    };

    const blob = new Blob([templates[type]], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}_template.csv`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    window.URL?.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Upload Guidelines */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Info" size={20} className="mr-2 text-primary" />
          Upload Guidelines
        </h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">File Requirements</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li className="flex items-center">
                <Icon name="Check" size={14} className="mr-2 text-success" />
                CSV format only
              </li>
              <li className="flex items-center">
                <Icon name="Check" size={14} className="mr-2 text-success" />
                Maximum file size: 10MB
              </li>
              <li className="flex items-center">
                <Icon name="Check" size={14} className="mr-2 text-success" />
                UTF-8 encoding preferred
              </li>
              <li className="flex items-center">
                <Icon name="Check" size={14} className="mr-2 text-success" />
                First row should contain headers
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Data Quality</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li className="flex items-center">
                <Icon name="AlertTriangle" size={14} className="mr-2 text-warning" />
                Avoid empty cells where possible
              </li>
              <li className="flex items-center">
                <Icon name="AlertTriangle" size={14} className="mr-2 text-warning" />
                Use consistent date formats (YYYY-MM-DD)
              </li>
              <li className="flex items-center">
                <Icon name="AlertTriangle" size={14} className="mr-2 text-warning" />
                Numeric values should not contain text
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Data Types */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Database" size={20} className="mr-2 text-accent" />
          Supported Data Types
        </h3>
        
        <div className="space-y-4">
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-foreground">Population Growth</h4>
              <Button variant="ghost" size="sm" onClick={() => downloadTemplate('population')}>
                <Icon name="Download" size={14} className="mr-1" />
                Template
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Historical population data with demographics and growth rates
            </p>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-foreground">Electricity Usage</h4>
              <Button variant="ghost" size="sm" onClick={() => downloadTemplate('electricity')}>
                <Icon name="Download" size={14} className="mr-1" />
                Template
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Energy consumption data by sector and time period
            </p>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-foreground">Traffic Patterns</h4>
              <Button variant="ghost" size="sm" onClick={() => downloadTemplate('traffic')}>
                <Icon name="Download" size={14} className="mr-1" />
                Template
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Vehicle counts, speeds, and congestion levels by location
            </p>
          </div>
        </div>
      </div>

      {/* Processing Info */}
      <div className="bg-muted/30 border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Cog" size={20} className="mr-2 text-secondary" />
          Processing Information
        </h3>
        
        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="flex items-start">
            <Icon name="Clock" size={14} className="mr-2 mt-0.5 text-primary" />
            Files are processed client-side for security and speed
          </p>
          <p className="flex items-start">
            <Icon name="Shield" size={14} className="mr-2 mt-0.5 text-success" />
            Your data never leaves your browser during validation
          </p>
          <p className="flex items-start">
            <Icon name="Zap" size={14} className="mr-2 mt-0.5 text-warning" />
            Large files may take a few moments to process
          </p>
        </div>
      </div>
    </div>
  );
};

export default UploadGuidelines;