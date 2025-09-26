import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Loader2 } from 'lucide-react';
import { GOOGLE_MAPS_CONFIG, MAP_STYLES, hasValidApiKey } from '../config/maps';
import { MockMap } from './MockMap';

interface GoogleMapProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: string;
  className?: string;
  onMapLoad?: (map: google.maps.Map) => void;
  children?: React.ReactNode;
  // Fallback props for mock map
  fallbackProps?: {
    reports?: any[];
    onReportSelect?: (report: any) => void;
    selectedReport?: any;
    showControls?: boolean;
  };
}

export function GoogleMap({
  center = GOOGLE_MAPS_CONFIG.defaultCenter,
  zoom = GOOGLE_MAPS_CONFIG.defaultZoom,
  height = '400px',
  className = '',
  onMapLoad,
  children,
  fallbackProps
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // If no valid API key, return mock map immediately
  if (!hasValidApiKey()) {
    return (
      <MockMap 
        height={height}
        className={className}
        reports={fallbackProps?.reports}
        onReportSelect={fallbackProps?.onReportSelect}
        selectedReport={fallbackProps?.selectedReport}
        showControls={fallbackProps?.showControls}
      />
    );
  }

  useEffect(() => {
    const initMap = async () => {
      try {
        const loader = new Loader({
          apiKey: GOOGLE_MAPS_CONFIG.apiKey,
          version: GOOGLE_MAPS_CONFIG.version,
          libraries: GOOGLE_MAPS_CONFIG.libraries
        });

        await loader.load();

        if (mapRef.current) {
          const mapInstance = new google.maps.Map(mapRef.current, {
            center,
            zoom,
            mapTypeControl: true,
            fullscreenControl: true,
            streetViewControl: true,
            zoomControl: true,
            styles: MAP_STYLES
          });

          setMap(mapInstance);
          setIsLoading(false);
          
          if (onMapLoad) {
            onMapLoad(mapInstance);
          }
        }
      } catch (err) {
        console.error('Error loading Google Maps:', err);
        setError('Failed to load Google Maps. Please check your API key and internet connection.');
        setIsLoading(false);
      }
    };

    initMap();
  }, [center.lat, center.lng, zoom, onMapLoad]);

  if (error) {
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 border border-gray-300 rounded ${className}`}
        style={{ height }}
      >
        <div className="text-center p-4">
          <div className="text-red-500 mb-2">Map Error</div>
          <div className="text-sm text-gray-600">{error}</div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 border border-gray-300 rounded ${className}`}
        style={{ height }}
      >
        <div className="flex items-center gap-2">
          <Loader2 className="size-6 animate-spin text-blue-500" />
          <span className="text-gray-600">Loading map...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} style={{ height }}>
      <div ref={mapRef} className="w-full h-full rounded" />
      {children}
    </div>
  );
}