import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingStatus = ({ isProcessing, processedCount, totalCount, currentFile }) => {
  if (!isProcessing && processedCount === 0) return null;

  const progress = totalCount > 0 ? (processedCount / totalCount) * 100 : 0;

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="Cog" size={20} className="mr-2 text-primary animate-spin" />
          Processing Files
        </h3>
        <span className="text-sm text-muted-foreground">
          {processedCount} of {totalCount} completed
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Overall Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Current File */}
      {currentFile && (
        <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
          <Icon name="FileText" size={16} className="text-muted-foreground" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Currently processing:</p>
            <p className="text-sm text-muted-foreground">{currentFile}</p>
          </div>
          <Icon name="Loader2" size={16} className="text-primary animate-spin" />
        </div>
      )}

      {/* Processing Steps */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center text-sm">
          <Icon name="CheckCircle" size={14} className="mr-2 text-success" />
          <span className="text-muted-foreground">File validation</span>
        </div>
        <div className="flex items-center text-sm">
          <Icon name="CheckCircle" size={14} className="mr-2 text-success" />
          <span className="text-muted-foreground">Data parsing</span>
        </div>
        <div className="flex items-center text-sm">
          <Icon name="Loader2" size={14} className="mr-2 text-primary animate-spin" />
          <span className="text-foreground">Quality checks</span>
        </div>
        <div className="flex items-center text-sm">
          <Icon name="Clock" size={14} className="mr-2 text-muted-foreground" />
          <span className="text-muted-foreground">Integration with analysis system</span>
        </div>
      </div>
    </div>
  );
};

export default ProcessingStatus;