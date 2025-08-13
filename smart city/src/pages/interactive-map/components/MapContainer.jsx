import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import sampleMarkers from '../../../data/sampleMarkers.json';
import useGoogleMaps from '../../../hooks/useGoogleMaps';
import FallbackMap from './FallbackMap';

const MapContainer = ({ layers, onFacilityClick, baseMap, searchQuery }) => {
  const [facilities] = useState([
    {
      id: 1,
      name: "Central Hospital",
      type: "Hospital", 
      lat: 40.7589,
      lng: -73.9851,
      color: "#DC2626",
      icon: "Cross",
      address: "1234 Medical Center Dr, New York, NY 10001",
      utilization: 85,
      stats: [
        { label: "Beds", value: "450" },
        { label: "Staff", value: "1,200" },
        { label: "Patients/Day", value: "800" },
        { label: "Emergency", value: "24/7" }
      ]
    },
    {
      id: 2,
      name: "Lincoln Elementary",
      type: "School",
      lat: 40.7505,
      lng: -73.9934,
      color: "#2563EB",
      icon: "GraduationCap",
      address: "567 Education Ave, New York, NY 10002",
      utilization: 92,
      stats: [
        { label: "Students", value: "650" },
        { label: "Teachers", value: "45" },
        { label: "Grades", value: "K-5" },
        { label: "Rating", value: "A+" }
      ]
    },
    {
      id: 3,
      name: "Metro Transit Hub",
      type: "Transport Hub",
      lat: 40.7282,
      lng: -74.0776,
      color: "#059669",
      icon: "Bus",
      address: "890 Transit Plaza, New York, NY 10003",
      utilization: 78,
      stats: [
        { label: "Daily Riders", value: "15K" },
        { label: "Routes", value: "12" },
        { label: "Platforms", value: "8" },
        { label: "Hours", value: "5AM-1AM" }
      ]
    },
    {
      id: 4,
      name: "Riverside Park",
      type: "Park",
      lat: 40.7829,
      lng: -73.9654,
      color: "#10B981",
      icon: "Trees",
      address: "321 Park Way, New York, NY 10004",
      utilization: 65,
      stats: [
        { label: "Area", value: "45 acres" },
        { label: "Visitors/Day", value: "2,500" },
        { label: "Facilities", value: "8" },
        { label: "Trails", value: "3.2 mi" }
      ]
    },
    {
      id: 5,
      name: "Power Station Alpha",
      type: "Utility Station",
      lat: 40.7061,
      lng: -74.0087,
      color: "#F59E0B",
      icon: "Zap",
      address: "999 Energy Blvd, New York, NY 10005",
      utilization: 88,
      stats: [
        { label: "Capacity", value: "500MW" },
        { label: "Efficiency", value: "94%" },
        { label: "Homes Served", value: "125K" },
        { label: "Uptime", value: "99.8%" }
      ]
    }
  ]);

  const [visibleFacilities, setVisibleFacilities] = useState([]);
  const [selectedFacility, setSelectedFacility] = useState(null);

  const mapOptions = {
    center: { lat: 40.7128, lng: -74.0060 },
    zoom: 12,
    mapTypeId: baseMap === 'street' ? 'roadmap' : 
              baseMap === 'satellite' ? 'satellite' : 
              baseMap === 'terrain' ? 'terrain' : 'hybrid'
  };

  const { 
    mapRef, 
    map, 
    isLoaded, 
    error, 
    addMarker, 
    clearMarkers, 
    setMapType, 
    toggleTraffic, 
    toggleTransit,
    addHeatmap 
  } = useGoogleMaps(mapOptions);

  // Update visible facilities based on layer filters
  useEffect(() => {
    const getLayerKey = (facilityType) => {
      const typeMap = {
        'Hospital': 'hospitals',
        'School': 'schools', 
        'Transport Hub': 'transport',
        'Park': 'parks',
        'Utility Station': 'utilities'
      };
      return typeMap?.[facilityType] || facilityType?.toLowerCase();
    };

    const filtered = facilities?.filter(facility => {
      const layerKey = getLayerKey(facility?.type);
      return layers?.[layerKey] === true;
    });

    setVisibleFacilities(filtered);
  }, [layers, facilities]);

  // Update map type when baseMap changes
  useEffect(() => {
    if (isLoaded) {
      setMapType(baseMap);
    }
  }, [baseMap, isLoaded, setMapType]);

  // Update facility markers when visible facilities change
  useEffect(() => {
    if (!isLoaded || !map) return;

    // Clear existing markers
    clearMarkers();

    // Add markers for visible facilities
    visibleFacilities?.forEach(facility => {
      addMarker(facility, (clickedFacility, event) => {
        setSelectedFacility(clickedFacility);
        onFacilityClick?.(clickedFacility, event);
      });
    });
  }, [visibleFacilities, isLoaded, map, clearMarkers, addMarker, onFacilityClick]);

  // Handle special layer overlays
  useEffect(() => {
    if (!isLoaded || !map) return;

    // Toggle traffic layer
    toggleTraffic(layers?.traffic);

    // Toggle transit layer  
    toggleTransit(layers?.transport);

    // Add population density heatmap
    if (layers?.population) {
      const populationData = [
        { lat: 40.7589, lng: -73.9851, weight: 0.8 },
        { lat: 40.7505, lng: -73.9934, weight: 0.9 },
        { lat: 40.7282, lng: -74.0776, weight: 0.6 },
        { lat: 40.7829, lng: -73.9654, weight: 0.4 },
        { lat: 40.7061, lng: -74.0087, weight: 0.7 }
      ];
      addHeatmap(populationData);
    }
  }, [layers, isLoaded, map, toggleTraffic, toggleTransit, addHeatmap]);

  // Handle search functionality
  useEffect(() => {
    if (!searchQuery || !map || !window.google) return;

    const service = new window.google.maps.places.PlacesService(map);
    const request = {
      query: searchQuery,
      fields: ['name', 'geometry', 'place_id', 'formatted_address']
    };

    service?.textSearch(request, (results, status) => {
      if (status === window.google?.maps?.places?.PlacesServiceStatus?.OK && results?.[0]) {
        const place = results?.[0];
        map?.setCenter(place?.geometry?.location);
        map?.setZoom(15);

        // Add search result marker
        const searchMarker = new window.google.maps.Marker({
          position: place?.geometry?.location,
          map: map,
          title: place?.name,
          icon: {
            path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
            fillColor: '#4F46E5',
            fillOpacity: 1,
            strokeColor: '#FFFFFF',
            strokeWeight: 2,
            scale: 6
          }
        });

        // Auto-remove search marker after 5 seconds
        setTimeout(() => {
          searchMarker?.setMap(null);
        }, 5000);
      }
    });
  }, [searchQuery, map]);

  if (error) {
  return <FallbackMap center={mapOptions.center} height={520} />;
}

  return (
    <div className="relative w-full h-full bg-muted">
      {/* Google Maps Container */}
      <div 
        ref={mapRef} 
        className="w-full h-full"
        style={{ minHeight: '400px' }}
      />
      
      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="text-center">
            <Icon name="Map" size={48} className="text-muted-foreground mx-auto mb-2 animate-pulse" />
            <div className="text-sm text-muted-foreground">Loading interactive map...</div>
          </div>
        </div>
      )}

      {/* Search Results Indicator */}
      {searchQuery && isLoaded && (
        <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-2 rounded-md shadow-elevation-2 z-10">
          <div className="flex items-center space-x-2">
            <Icon name="Search" size={16} />
            <span className="text-sm font-medium">Searching: {searchQuery}</span>
          </div>
        </div>
      )}

      {/* Layer Status Indicator */}
      {isLoaded && (
        <div className="absolute bottom-4 right-4 bg-card border border-border rounded-lg p-2 shadow-elevation-1 z-10">
          <div className="text-xs text-muted-foreground">
            Active Layers: {Object.values(layers)?.filter(Boolean)?.length}
            {layers?.traffic && <span className="ml-2 text-red-500">• Traffic</span>}
            {layers?.population && <span className="ml-2 text-blue-500">• Population</span>}
          </div>
        </div>
      )}
    </div>
  );
};

export default MapContainer;