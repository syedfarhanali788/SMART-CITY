import React, { useState, useCallback } from 'react';
import Papa from 'papaparse';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FileUploadZone from './components/FileUploadZone';
import FileTable from './components/FileTable';
import DataPreviewModal from './components/DataPreviewModal';
import UploadGuidelines from './components/UploadGuidelines';
import ProcessingStatus from './components/ProcessingStatus';

const DataUpload = () => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedCount, setProcessedCount] = useState(0);
  const [currentProcessingFile, setCurrentProcessingFile] = useState('');
  const [previewModal, setPreviewModal] = useState({
    isOpen: false,
    file: null,
    data: null
  });

  const handleFilesSelected = useCallback((newFiles) => {
    const processedFiles = newFiles?.map(file => ({
      ...file,
      status: 'pending',
      id: Date.now() + Math.random()
    }));

    setFiles(prev => [...prev, ...processedFiles]);

    // Auto-validate files
    processedFiles?.forEach((file, index) => {
      setTimeout(() => {
        validateFile(file, files?.length + index);
      }, 100 * index);
    });
  }, [files?.length]);

  const validateFile = (file, fileIndex) => {
    setFiles(prev => prev?.map((f, i) => 
      i === fileIndex ? { ...f, status: 'uploading' } : f
    ));

    Papa?.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const hasErrors = results?.errors?.length > 0;
        const status = hasErrors ? 'error' : 'success';
        
        setFiles(prev => prev?.map((f, i) => 
          i === fileIndex ? { 
            ...f, 
            status, 
            data: results?.data,
            errors: results?.errors 
          } : f
        ));
      },
      error: () => {
        setFiles(prev => prev?.map((f, i) => 
          i === fileIndex ? { ...f, status: 'error' } : f
        ));
      }
    });
  };

  const handlePreview = (file, index) => {
    setPreviewModal({
      isOpen: true,
      file,
      data: file?.data || null
    });
  };

  const handleDelete = (index) => {
    setFiles(prev => prev?.filter((_, i) => i !== index));
  };

  const handleProcessFile = (file, index) => {
    setFiles(prev => prev?.map((f, i) => 
      i === index ? { ...f, status: 'processing' } : f
    ));

    // Simulate processing
    setTimeout(() => {
      setFiles(prev => prev?.map((f, i) => 
        i === index ? { ...f, status: 'success' } : f
      ));
    }, 2000);
  };

  const handleProcessAll = () => {
    const readyFiles = files?.filter(f => f?.status === 'success');
    if (readyFiles?.length === 0) return;

    setIsProcessing(true);
    setProcessedCount(0);

    readyFiles?.forEach((file, index) => {
      setTimeout(() => {
        setCurrentProcessingFile(file?.name);
        setFiles(prev => prev?.map(f => 
          f?.id === file?.id ? { ...f, status: 'processing' } : f
        ));

        setTimeout(() => {
          setFiles(prev => prev?.map(f => 
            f?.id === file?.id ? { ...f, status: 'success' } : f
          ));
          setProcessedCount(prev => prev + 1);

          if (index === readyFiles?.length - 1) {
            setIsProcessing(false);
            setCurrentProcessingFile('');
          }
        }, 1500);
      }, index * 2000);
    });
  };

  const handleClearQueue = () => {
    setFiles([]);
    setProcessedCount(0);
    setIsProcessing(false);
    setCurrentProcessingFile('');
  };

  const readyFilesCount = files?.filter(f => f?.status === 'success')?.length;
  const hasFiles = files?.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Data Upload</h1>
                <p className="text-muted-foreground">
                  Import CSV datasets for population growth, electricity usage, and traffic patterns
                </p>
              </div>
              
              {hasFiles && (
                <div className="flex items-center space-x-3">
                  <Button 
                    variant="outline" 
                    onClick={handleClearQueue}
                    disabled={isProcessing}
                  >
                    <Icon name="Trash2" size={16} className="mr-2" />
                    Clear Queue
                  </Button>
                  <Button 
                    variant="default" 
                    onClick={handleProcessAll}
                    disabled={readyFilesCount === 0 || isProcessing}
                  >
                    <Icon name="Play" size={16} className="mr-2" />
                    Process All Files ({readyFilesCount})
                  </Button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Processing Status */}
              <ProcessingStatus
                isProcessing={isProcessing}
                processedCount={processedCount}
                totalCount={files?.filter(f => f?.status === 'success')?.length}
                currentFile={currentProcessingFile}
              />

              {/* Upload Zone */}
              <FileUploadZone
                onFilesSelected={handleFilesSelected}
                isProcessing={isProcessing}
              />

              {/* File Table */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Uploaded Files</h2>
                  {hasFiles && (
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-success rounded-full mr-2" />
                        Ready: {files?.filter(f => f?.status === 'success')?.length}
                      </span>
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-warning rounded-full mr-2" />
                        Processing: {files?.filter(f => f?.status === 'processing')?.length}
                      </span>
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-error rounded-full mr-2" />
                        Errors: {files?.filter(f => f?.status === 'error')?.length}
                      </span>
                    </div>
                  )}
                </div>
                
                <FileTable
                  files={files}
                  onPreview={handlePreview}
                  onDelete={handleDelete}
                  onProcess={handleProcessFile}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <UploadGuidelines />
            </div>
          </div>
        </div>
      </main>
      {/* Preview Modal */}
      <DataPreviewModal
        isOpen={previewModal?.isOpen}
        onClose={() => setPreviewModal({ isOpen: false, file: null, data: null })}
        file={previewModal?.file}
        previewData={previewModal?.data}
      />
    </div>
  );
};

export default DataUpload;