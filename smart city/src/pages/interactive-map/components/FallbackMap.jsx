
import React from 'react';

const FallbackMap = ({ center = { lat: 20.5937, lng: 78.9629 }, height = 520 }) => {
  const url = `https://www.openstreetmap.org/export/embed.html?bbox=${center.lng-0.1}%2C${center.lat-0.1}%2C${center.lng+0.1}%2C${center.lat+0.1}&layer=mapnik&marker=${center.lat}%2C${center.lng}`;
  return (
    <div className="w-full border border-border rounded-md overflow-hidden">
      <iframe
        title="Map"
        src={url}
        style={{ width: '100%', height: height }}
        loading="lazy"
      />
      <div className="p-2 text-xs text-muted-foreground bg-muted">
        Showing OpenStreetMap fallback. Add <code>VITE_GOOGLE_MAPS_API_KEY</code> in <code>.env</code> to enable the full interactive map with traffic, transit and heatmap layers.
      </div>
    </div>
  );
};

export default FallbackMap;
