import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const MapToolbar = ({ onSaveView, onExportMap, onPrintMap, onShareLocation, onBaseMapChange, currentBaseMap }) => {
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [measureMode, setMeasureMode] = useState(false);
  const [drawMode, setDrawMode] = useState(false);

  const baseMapOptions = [
    { value: 'street', label: 'Street Map' },
    { value: 'satellite', label: 'Satellite' },
    { value: 'terrain', label: 'Terrain' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  const tools = [
    { id: 'measure', label: 'Measure', icon: 'Ruler', active: measureMode },
    { id: 'draw', label: 'Draw', icon: 'Pencil', active: drawMode },
    { id: 'fullscreen', label: 'Fullscreen', icon: 'Maximize2', active: false }
  ];

  const handleToolClick = (toolId) => {
    switch (toolId) {
      case 'measure':
        setMeasureMode(!measureMode);
        setDrawMode(false);
        break;
      case 'draw':
        setDrawMode(!drawMode);
        setMeasureMode(false);
        break;
      case 'fullscreen':
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          document.documentElement?.requestFullscreen();
        }
        break;
      default:
        break;
    }
  };

  return (
    <>
      {/* Desktop Toolbar */}
      <div className="hidden md:flex absolute top-4 left-1/2 transform -translate-x-1/2 z-1000 bg-card border border-border rounded-lg shadow-elevation-2 p-2">
        <div className="flex items-center space-x-2">
          {/* Base Map Selector */}
          <div className="flex items-center space-x-2 pr-2 border-r border-border">
            <Icon name="Map" size={16} className="text-muted-foreground" />
            <Select
              options={baseMapOptions}
              value={currentBaseMap}
              onChange={onBaseMapChange}
              placeholder="Map Type"
              className="w-32"
            />
          </div>

          {/* Tools */}
          <div className="flex items-center space-x-1">
            {tools?.map((tool) => (
              <Button
                key={tool?.id}
                variant={tool?.active ? "default" : "ghost"}
                size="sm"
                onClick={() => handleToolClick(tool?.id)}
                iconName={tool?.icon}
                iconSize={16}
                className="px-3"
              >
                {tool?.label}
              </Button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-1 pl-2 border-l border-border">
            <Button
              variant="ghost"
              size="sm"
              onClick={onSaveView}
              iconName="Save"
              iconSize={16}
              className="px-3"
            >
              Save View
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onExportMap}
              iconName="Download"
              iconSize={16}
              className="px-3"
            >
              Export
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={onPrintMap}
              iconName="Printer"
              iconSize={16}
              className="px-3"
            >
              Print
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={onShareLocation}
              iconName="Share"
              iconSize={16}
              className="px-3"
            >
              Share
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Toolbar */}
      <div className="md:hidden absolute top-4 right-4 z-1000">
        <Button
          variant="default"
          size="icon"
          onClick={() => setIsToolsOpen(!isToolsOpen)}
          iconName="Settings"
          iconSize={20}
          className="shadow-elevation-2"
        />

        {/* Mobile Tools Menu */}
        {isToolsOpen && (
          <div className="absolute top-12 right-0 bg-card border border-border rounded-lg shadow-elevation-2 p-2 w-48">
            <div className="space-y-2">
              {/* Base Map */}
              <div className="pb-2 border-b border-border">
                <Select
                  options={baseMapOptions}
                  value={currentBaseMap}
                  onChange={onBaseMapChange}
                  placeholder="Map Type"
                  label="Base Map"
                />
              </div>

              {/* Tools */}
              <div className="space-y-1">
                {tools?.map((tool) => (
                  <Button
                    key={tool?.id}
                    variant={tool?.active ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleToolClick(tool?.id)}
                    iconName={tool?.icon}
                    iconPosition="left"
                    fullWidth
                    className="justify-start"
                  >
                    {tool?.label}
                  </Button>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-border space-y-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onSaveView();
                    setIsToolsOpen(false);
                  }}
                  iconName="Save"
                  iconPosition="left"
                  fullWidth
                  className="justify-start"
                >
                  Save View
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onExportMap();
                    setIsToolsOpen(false);
                  }}
                  iconName="Download"
                  iconPosition="left"
                  fullWidth
                  className="justify-start"
                >
                  Export Map
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onShareLocation();
                    setIsToolsOpen(false);
                  }}
                  iconName="Share"
                  iconPosition="left"
                  fullWidth
                  className="justify-start"
                >
                  Share Location
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Mobile Overlay */}
      {isToolsOpen && (
        <div 
          className="md:hidden fixed inset-0 z-999"
          onClick={() => setIsToolsOpen(false)}
        />
      )}
      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 z-1000 flex flex-col space-y-2">
        <Button
          variant="default"
          size="icon"
          onClick={() => {/* Handle zoom in */}}
          iconName="Plus"
          iconSize={20}
          className="shadow-elevation-2"
        />
        <Button
          variant="default"
          size="icon"
          onClick={() => {/* Handle zoom out */}}
          iconName="Minus"
          iconSize={20}
          className="shadow-elevation-2"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={() => {/* Handle reset view */}}
          iconName="RotateCcw"
          iconSize={16}
          className="shadow-elevation-2"
        />
      </div>
      {/* Measurement Display */}
      {measureMode && (
        <div className="absolute bottom-4 left-4 z-1000 bg-card border border-border rounded-lg shadow-elevation-2 p-3">
          <div className="flex items-center space-x-2">
            <Icon name="Ruler" size={16} className="text-primary" />
            <div>
              <div className="text-sm font-medium text-foreground">Measurement Mode</div>
              <div className="text-xs text-muted-foreground">Click points to measure distance</div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMeasureMode(false)}
              iconName="X"
              iconSize={16}
            />
          </div>
        </div>
      )}
      {/* Drawing Display */}
      {drawMode && (
        <div className="absolute bottom-4 left-4 z-1000 bg-card border border-border rounded-lg shadow-elevation-2 p-3">
          <div className="flex items-center space-x-2">
            <Icon name="Pencil" size={16} className="text-primary" />
            <div>
              <div className="text-sm font-medium text-foreground">Drawing Mode</div>
              <div className="text-xs text-muted-foreground">Click and drag to draw boundaries</div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDrawMode(false)}
              iconName="X"
              iconSize={16}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default MapToolbar;