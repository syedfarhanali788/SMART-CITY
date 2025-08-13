import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileUploadZone = ({ onFilesSelected, isProcessing }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e?.dataTransfer?.files);
    const csvFiles = files?.filter(file => file?.type === 'text/csv' || file?.name?.endsWith('.csv'));
    if (csvFiles?.length > 0) {
      onFilesSelected(csvFiles);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    onFilesSelected(files);
    e.target.value = '';
  };

  const handleBrowseClick = () => {
    fileInputRef?.current?.click();
  };

  return (
    <div
      className={`
        relative border-2 border-dashed rounded-lg h-48 flex flex-col items-center justify-center
        transition-all duration-200 cursor-pointer
        ${isDragOver 
          ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 bg-muted/30'
        }
        ${isProcessing ? 'opacity-50 pointer-events-none' : ''}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleBrowseClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".csv"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div className="flex flex-col items-center space-y-4">
        <div className={`
          w-16 h-16 rounded-full flex items-center justify-center
          ${isDragOver ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
        `}>
          <Icon name="Upload" size={24} />
        </div>
        
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {isDragOver ? 'Drop files here' : 'Upload CSV Files'}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Drag and drop your CSV files here, or click to browse
          </p>
          
          <Button variant="outline" size="sm" disabled={isProcessing}>
            <Icon name="FolderOpen" size={16} className="mr-2" />
            Browse Files
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
          <span className="flex items-center">
            <Icon name="FileText" size={12} className="mr-1" />
            CSV only
          </span>
          <span className="flex items-center">
            <Icon name="HardDrive" size={12} className="mr-1" />
            Max 10MB
          </span>
          <span className="flex items-center">
            <Icon name="Files" size={12} className="mr-1" />
            Multiple files
          </span>
        </div>
      </div>
    </div>
  );
};

export default FileUploadZone;