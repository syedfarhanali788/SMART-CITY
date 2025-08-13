import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MapSidebar from './components/MapSidebar';
import MapToolbar from './components/MapToolbar';
import MapContainer from './components/MapContainer';
import FacilityPopup from './components/FacilityPopup';

import Button from '../../components/ui/Button';

const InteractiveMap = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [popupPosition, setPopupPosition] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [baseMap, setBaseMap] = useState('street');
  const [searchQuery, setSearchQuery] = useState('');
  const [layers, setLayers] = useState({
    hospitals: true,
    schools: true,
    transport: true,
    parks: false,
    utilities: false,
    population: false,
    traffic: false,
    zoning: false
  });

  // Handle responsive sidebar behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLayerToggle = (layerId, enabled) => {
    setLayers(prev => ({
      ...prev,
      [layerId]: enabled
    }));
  };

  const handleFacilityClick = (facility, event) => {
    setSelectedFacility(facility);
    if (event) {
      setPopupPosition({
        x: event?.clientX,
        y: event?.clientY
      });
    }
    setShowPopup(true);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    // In a real app, this would trigger map search functionality
    console.log('Searching for:', query);
  };

  const handleSaveView = () => {
    // Save current map view to user preferences
    const viewData = {
      center: { lat: 40.7128, lng: -74.0060 },
      zoom: 12,
      layers: layers,
      baseMap: baseMap,
      timestamp: new Date()?.toISOString()
    };
    localStorage.setItem('savedMapView', JSON.stringify(viewData));
    
    // Show success notification (in a real app)
    console.log('Map view saved successfully');
  };

  const handleExportMap = () => {
    // Export current map as image or PDF
    console.log('Exporting map...');
    // In a real implementation, this would generate and download the map
  };

  const handlePrintMap = () => {
    // Print current map view
    window.print();
  };

  const handleShareLocation = () => {
    // Generate shareable link for current map view
    const shareUrl = `${window.location?.origin}/interactive-map?lat=40.7128&lng=-74.0060&zoom=12&layers=${Object.keys(layers)?.filter(key => layers?.[key])?.join(',')}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Smart City Map View',
        text: 'Check out this city planning view',
        url: shareUrl
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard?.writeText(shareUrl);
      console.log('Map link copied to clipboard');
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <div className="pt-16">
        {/* Breadcrumb - only show on desktop when sidebar is closed */}
        <div className={`${sidebarOpen ? 'md:ml-96' : ''} transition-all duration-300`}>
          <div className="p-6 pb-0">
            <Breadcrumb />
          </div>
        </div>

        {/* Map Container */}
        <div className="relative">
          {/* Sidebar Toggle Button */}
          <Button
            variant="default"
            size="icon"
            onClick={toggleSidebar}
            className={`
              fixed top-20 z-1000 shadow-elevation-2 transition-all duration-300
              ${sidebarOpen ? 'left-80 md:left-96' : 'left-4'}
            `}
            iconName={sidebarOpen ? "PanelLeftClose" : "PanelLeftOpen"}
            iconSize={20}
          />

          {/* Map Area */}
          <div className={`
            transition-all duration-300 h-[calc(100vh-4rem)]
            ${sidebarOpen ? 'md:ml-96' : ''}
          `}>
            <MapContainer
              layers={layers}
              onFacilityClick={handleFacilityClick}
              baseMap={baseMap}
              searchQuery={searchQuery}
            />

            {/* Map Toolbar */}
            <MapToolbar
              onSaveView={handleSaveView}
              onExportMap={handleExportMap}
              onPrintMap={handlePrintMap}
              onShareLocation={handleShareLocation}
              onBaseMapChange={setBaseMap}
              currentBaseMap={baseMap}
            />
          </div>

          {/* Sidebar */}
          <MapSidebar
            isOpen={sidebarOpen}
            onToggle={toggleSidebar}
            selectedFacility={selectedFacility}
            onLayerToggle={handleLayerToggle}
            layers={layers}
            onSearch={handleSearch}
          />

          {/* Facility Popup */}
          <FacilityPopup
            facility={selectedFacility}
            isOpen={showPopup}
            onClose={() => setShowPopup(false)}
            position={popupPosition}
          />

          {/* Map Status Bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border p-2 z-1000">
            <div className={`
              flex items-center justify-between text-xs text-muted-foreground
              ${sidebarOpen ? 'md:ml-96' : ''}
              transition-all duration-300
            `}>
              <div className="flex items-center space-x-4">
                <span>Coordinates: 40.7128°N, 74.0060°W</span>
                <span>Zoom: Level 12</span>
                <span>Scale: 1:50,000</span>
              </div>
              <div className="flex items-center space-x-4">
                <span>
                  Active Layers: {Object.values(layers)?.filter(Boolean)?.length}
                </span>
                <span>Last Updated: {new Date()?.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;