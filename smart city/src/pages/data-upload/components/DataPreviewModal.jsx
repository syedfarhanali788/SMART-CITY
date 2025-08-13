import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DataPreviewModal = ({ isOpen, onClose, file, previewData }) => {
  if (!isOpen || !file) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-elevation-3 w-full max-w-4xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="FileText" size={20} className="text-primary" />
            <div>
              <h2 className="text-lg font-semibold text-foreground">{file?.name}</h2>
              <p className="text-sm text-muted-foreground">Data Preview</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden p-6">
          {previewData && previewData?.length > 0 ? (
            <div className="space-y-4">
              {/* Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted/30 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="BarChart3" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">Total Rows</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground mt-2">{previewData?.length}</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Columns" size={16} className="text-accent" />
                    <span className="text-sm font-medium text-foreground">Columns</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground mt-2">
                    {previewData?.[0] ? Object.keys(previewData?.[0])?.length : 0}
                  </p>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <span className="text-sm font-medium text-foreground">Status</span>
                  </div>
                  <p className="text-sm font-medium text-success mt-2">Valid Format</p>
                </div>
              </div>

              {/* Data Table */}
              <div className="border border-border rounded-lg overflow-hidden">
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full">
                    <thead className="bg-muted/50 sticky top-0">
                      <tr>
                        {previewData?.[0] && Object.keys(previewData?.[0])?.map((header, index) => (
                          <th key={index} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {previewData?.slice(0, 10)?.map((row, rowIndex) => (
                        <tr key={rowIndex} className="hover:bg-muted/30">
                          {Object.values(row)?.map((cell, cellIndex) => (
                            <td key={cellIndex} className="px-4 py-3 text-sm text-foreground whitespace-nowrap">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {previewData?.length > 10 && (
                  <div className="bg-muted/30 px-4 py-2 text-center">
                    <p className="text-sm text-muted-foreground">
                      Showing first 10 rows of {previewData?.length} total rows
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Icon name="AlertCircle" size={48} className="mx-auto text-warning mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No Preview Available</h3>
              <p className="text-muted-foreground">Unable to parse the CSV file or no data found</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {previewData && previewData?.length > 0 && (
            <Button variant="default">
              <Icon name="Download" size={16} className="mr-2" />
              Export Preview
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataPreviewModal;