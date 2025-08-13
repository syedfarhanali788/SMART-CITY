import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const MapSidebar = ({ isOpen, onToggle, selectedFacility, onLayerToggle, layers, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('layers');

  const facilityTypes = [
    { id: 'hospitals', label: 'Hospitals', color: '#DC2626', count: 12, icon: 'Cross' },
    { id: 'schools', label: 'Schools', color: '#2563EB', count: 28, icon: 'GraduationCap' },
    { id: 'transport', label: 'Transport Hubs', color: '#059669', count: 15, icon: 'Bus' },
    { id: 'parks', label: 'Parks & Recreation', color: '#10B981', count: 22, icon: 'Trees' },
    { id: 'utilities', label: 'Utility Stations', color: '#F59E0B', count: 8, icon: 'Zap' }
  ];

  const overlayLayers = [
    { id: 'population', label: 'Population Density', description: 'Demographic distribution across districts' },
    { id: 'traffic', label: 'Traffic Patterns', description: 'Real-time and historical traffic data' },
    { id: 'utilities', label: 'Utility Networks', description: 'Water, electricity, and gas infrastructure' },
    { id: 'zoning', label: 'Zoning Areas', description: 'Residential, commercial, and industrial zones' }
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      onSearch(searchQuery);
    }
  };

  const tabs = [
    { id: 'layers', label: 'Layers', icon: 'Layers' },
    { id: 'info', label: 'Info', icon: 'Info' },
    { id: 'legend', label: 'Legend', icon: 'Map' }
  ];

  return (
    <>
      {/* Sidebar */}
      <div className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] bg-card border-r border-border shadow-elevation-2 z-1000
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        w-80 md:w-96
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Map Controls</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            iconName="X"
            iconSize={20}
          />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`
                flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-smooth
                ${activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'layers' && (
            <div className="p-4 space-y-6">
              {/* Search */}
              <div>
                <form onSubmit={handleSearch} className="space-y-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search locations, facilities..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e?.target?.value)}
                      className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  </div>
                  <Button type="submit" variant="outline" size="sm" fullWidth>
                    Search Map
                  </Button>
                </form>
              </div>

              {/* Facility Layers */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Facility Types</h3>
                <div className="space-y-3">
                  {facilityTypes?.map((facility) => (
                    <div key={facility?.id} className="flex items-center justify-between">
                      <Checkbox
                        checked={layers?.[facility?.id] || false}
                        onChange={(e) => onLayerToggle(facility?.id, e?.target?.checked)}
                        label={
                          <div className="flex items-center space-x-3">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: facility?.color }}
                            />
                            <div>
                              <span className="text-sm font-medium text-foreground">{facility?.label}</span>
                              <span className="text-xs text-muted-foreground ml-2">({facility?.count})</span>
                            </div>
                          </div>
                        }
                      />
                      <Icon name={facility?.icon} size={16} className="text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Overlay Layers */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Data Overlays</h3>
                <div className="space-y-3">
                  {overlayLayers?.map((overlay) => (
                    <div key={overlay?.id}>
                      <Checkbox
                        checked={layers?.[overlay?.id] || false}
                        onChange={(e) => onLayerToggle(overlay?.id, e?.target?.checked)}
                        label={overlay?.label}
                      />
                      <p className="text-xs text-muted-foreground mt-1 ml-6">{overlay?.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'info' && (
            <div className="p-4">
              {selectedFacility ? (
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: selectedFacility?.color }}
                    >
                      <Icon name={selectedFacility?.icon} size={16} color="white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground">{selectedFacility?.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedFacility?.type}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-1">Address</h4>
                      <p className="text-sm text-muted-foreground">{selectedFacility?.address}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-1">Capacity</h4>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${selectedFacility?.utilization}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{selectedFacility?.utilization}%</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">Statistics</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedFacility?.stats?.map((stat, index) => (
                          <div key={index} className="bg-muted rounded-md p-3">
                            <div className="text-lg font-semibold text-foreground">{stat?.value}</div>
                            <div className="text-xs text-muted-foreground">{stat?.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Button variant="outline" size="sm" fullWidth iconName="ExternalLink">
                      View Details
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Icon name="MapPin" size={48} className="text-muted-foreground mx-auto mb-3" />
                  <h3 className="text-sm font-medium text-foreground mb-1">No Selection</h3>
                  <p className="text-xs text-muted-foreground">Click on a facility or area to view details</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'legend' && (
            <div className="p-4 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Facility Legend</h3>
                <div className="space-y-2">
                  {facilityTypes?.map((facility) => (
                    <div key={facility?.id} className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: facility?.color }}
                      />
                      <span className="text-sm text-foreground">{facility?.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Population Density</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-green-200 rounded" />
                      <span className="text-sm text-foreground">Low</span>
                    </div>
                    <span className="text-xs text-muted-foreground">&lt; 1,000/km²</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-yellow-300 rounded" />
                      <span className="text-sm text-foreground">Medium</span>
                    </div>
                    <span className="text-xs text-muted-foreground">1,000-5,000/km²</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-red-400 rounded" />
                      <span className="text-sm text-foreground">High</span>
                    </div>
                    <span className="text-xs text-muted-foreground">&gt; 5,000/km²</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Traffic Flow</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-1 bg-green-500 rounded" />
                    <span className="text-sm text-foreground">Light Traffic</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-1 bg-yellow-500 rounded" />
                    <span className="text-sm text-foreground">Moderate Traffic</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-1 bg-red-500 rounded" />
                    <span className="text-sm text-foreground">Heavy Traffic</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Mobile Bottom Drawer */}
      <div className={`
        md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-elevation-3 z-1000
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-y-0' : 'translate-y-full'}
        max-h-[60vh] overflow-hidden
      `}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Map Controls</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            iconName="ChevronDown"
            iconSize={20}
          />
        </div>
        <div className="overflow-y-auto max-h-[calc(60vh-4rem)]">
          {/* Same content as desktop but optimized for mobile */}
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`
                    flex flex-col items-center space-y-1 py-2 px-3 rounded-md text-xs font-medium transition-smooth
                    ${activeTab === tab?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
            {/* Tab content would be rendered here similar to desktop */}
          </div>
        </div>
      </div>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-999"
          onClick={onToggle}
        />
      )}
    </>
  );
};

export default MapSidebar;