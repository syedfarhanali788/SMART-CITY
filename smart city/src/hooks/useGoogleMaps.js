import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

const useGoogleMaps = (mapOptions = {}) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const markersRef = useRef([]);

  const defaultOptions = {
    center: { lat: 40.7128, lng: -74.0060 }, // New York City
    zoom: 12,
    mapTypeId: 'roadmap',
    gestureHandling: 'cooperative',
    zoomControl: true,
    mapTypeControl: true,
    scaleControl: true,
    streetViewControl: true,
    rotateControl: true,
    fullscreenControl: true,
    styles: [
      {
        featureType: 'poi',
        elementType: 'labels',
        stylers: [{ visibility: 'on' }]
      }
    ]
  };

  useEffect(() => {
    const initializeMap = async () => {
      if (!mapRef?.current || map) return;

      const apiKey = import.meta.env?.VITE_GOOGLE_MAPS_API_KEY;
      
      if (!apiKey || apiKey === 'your-google-maps-api-key-here' || apiKey === 'your-actual-google-maps-api-key-here') {
        setError('Google Maps API key is missing or not configured. Please add VITE_GOOGLE_MAPS_API_KEY to your .env file.');
        setIsLoaded(false);
        return;
      }

      try {
        const loader = new Loader({
          apiKey: apiKey,
          version: 'weekly',
          libraries: ['places', 'geometry', 'drawing', 'visualization']
        });

        const google = await loader?.load();
        
        const mapInstance = new google.maps.Map(mapRef.current, {
          ...defaultOptions,
          ...mapOptions
        });

        // Add traffic layer support
        const trafficLayer = new google.maps.TrafficLayer();
        mapInstance.trafficLayer = trafficLayer;

        // Add transit layer support
        const transitLayer = new google.maps.TransitLayer();
        mapInstance.transitLayer = transitLayer;

        // Store google maps reference globally for other components
        window.google = google;

        setMap(mapInstance);
        setIsLoaded(true);
        setError(null);
      } catch (err) {
        console.error('Error loading Google Maps:', err);
        let errorMessage = 'Failed to load Google Maps. ';
        
        if (err?.message?.includes('API key')) {
          errorMessage += 'Please verify your API key is correct and has the required permissions.';
        } else if (err?.message?.includes('quota')) {
          errorMessage += 'API quota exceeded. Please check your Google Cloud Console billing settings.';
        } else if (err?.message?.includes('network')) {
          errorMessage += 'Network error. Please check your internet connection.';
        } else {
          errorMessage += 'Please check your API key and internet connection.';
        }
        
        setError(errorMessage);
        setIsLoaded(false);
      }
    };

    initializeMap();
  }, [mapOptions]);

  const addMarker = (facility, onClick) => {
    if (!map || !window.google) return null;

    // Create custom marker icon based on facility type
    const getMarkerIcon = (facility) => {
      const colors = {
        'Hospital': '#DC2626',
        'School': '#2563EB',
        'Transport Hub': '#059669',
        'Park': '#10B981',
        'Utility Station': '#F59E0B'
      };

      return {
        path: window.google?.maps?.SymbolPath?.CIRCLE,
        fillColor: colors?.[facility?.type] || '#6B7280',
        fillOpacity: 1,
        strokeColor: '#FFFFFF',
        strokeWeight: 2,
        scale: 8
      };
    };

    const marker = new window.google.maps.Marker({
      position: { lat: facility?.lat, lng: facility?.lng },
      map: map,
      title: facility?.name,
      icon: getMarkerIcon(facility),
      animation: window.google.maps.Animation.DROP
    });

    // Create info window for facility details
    const infoWindowContent = `
      <div class="p-3 min-w-64">
        <h3 class="font-bold text-lg mb-2">${facility?.name}</h3>
        <p class="text-gray-600 mb-2">${facility?.type}</p>
        <p class="text-sm text-gray-500 mb-3">${facility?.address}</p>
        <div class="grid grid-cols-2 gap-2 text-xs">
          ${facility?.stats?.map(stat => `
            <div class="bg-gray-50 p-2 rounded">
              <div class="font-medium">${stat?.label}</div>
              <div class="text-gray-600">${stat?.value}</div>
            </div>
          `)?.join('')}
        </div>
        <div class="mt-3">
          <div class="text-sm font-medium">Utilization: ${facility?.utilization}%</div>
          <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div 
              class="h-2 rounded-full ${facility?.utilization > 80 ? 'bg-red-500' : facility?.utilization > 60 ? 'bg-yellow-500' : 'bg-green-500'}" 
              style="width: ${facility?.utilization}%"
            ></div>
          </div>
        </div>
      </div>
    `;

    const infoWindow = new window.google.maps.InfoWindow({
      content: infoWindowContent
    });

    marker?.addListener('click', (event) => {
      // Close other info windows
      markersRef?.current?.forEach(m => m?.infoWindow?.close());
      
      // Open this info window
      infoWindow?.open(map, marker);
      
      // Call external click handler
      if (onClick) {
        onClick(facility, event);
      }
    });

    // Store reference to marker and info window
    marker.infoWindow = infoWindow;
    markersRef?.current?.push(marker);

    return marker;
  };

  const clearMarkers = () => {
    markersRef?.current?.forEach(marker => {
      marker?.infoWindow?.close();
      marker?.setMap(null);
    });
    markersRef.current = [];
  };

  const setMapType = (mapType) => {
    if (!map) return;
    
    const mapTypes = {
      'street': 'roadmap',
      'satellite': 'satellite',
      'hybrid': 'hybrid',
      'terrain': 'terrain'
    };
    
    map?.setMapTypeId(mapTypes?.[mapType] || 'roadmap');
  };

  const toggleTraffic = (show) => {
    if (!map?.trafficLayer) return;
    
    if (show) {
      map?.trafficLayer?.setMap(map);
    } else {
      map?.trafficLayer?.setMap(null);
    }
  };

  const toggleTransit = (show) => {
    if (!map?.transitLayer) return;
    
    if (show) {
      map?.transitLayer?.setMap(map);
    } else {
      map?.transitLayer?.setMap(null);
    }
  };

  const addHeatmap = (locations, intensity = 1) => {
    if (!map || !window.google?.maps?.visualization) return;

    const heatmapData = locations?.map(location => ({
      location: new window.google.maps.LatLng(location?.lat, location?.lng),
      weight: location?.weight || 1
    }));

    const heatmap = new window.google.maps.visualization.HeatmapLayer({
      data: heatmapData,
      radius: 20,
      opacity: 0.6
    });

    heatmap?.setMap(map);
    return heatmap;
  };

  return {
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
  };
};

export default useGoogleMaps;