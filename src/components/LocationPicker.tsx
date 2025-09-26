import React, { useState, useCallback, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { GoogleMap } from './GoogleMap';
import { MockLocationPicker } from './MockLocationPicker';
import { MapPin, Loader2, Navigation, Search } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { GOOGLE_MAPS_CONFIG, hasValidApiKey } from '../config/maps';

interface LocationPickerProps {
  onLocationSelect: (location: { lat: number; lng: number; address: string }) => void;
  initialLocation?: { lat: number; lng: number; address: string };
  placeholder?: string;
}

export function LocationPicker({ 
  onLocationSelect, 
  initialLocation,
  placeholder = "Search for a location or click on the map..." 
}: LocationPickerProps) {
  // If no valid API key, use mock location picker
  if (!hasValidApiKey()) {
    return (
      <MockLocationPicker
        onLocationSelect={onLocationSelect}
        initialLocation={initialLocation}
        placeholder={placeholder}
      />
    );
  }

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);
  const [searchInput, setSearchInput] = useState(initialLocation?.address || '');
  const [selectedLocation, setSelectedLocation] = useState(initialLocation || null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [geocoder, setGeocoder] = useState<google.maps.Geocoder | null>(null);

  const onMapLoad = useCallback((mapInstance: google.maps.Map) => {
    setMap(mapInstance);
    
    // Initialize geocoder
    const geocoderInstance = new google.maps.Geocoder();
    setGeocoder(geocoderInstance);

    // Add click listener to map
    mapInstance.addListener('click', (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        handleLocationSelect(lat, lng);
      }
    });

    // Set initial marker if location provided
    if (initialLocation) {
      const initialMarker = new google.maps.Marker({
        position: { lat: initialLocation.lat, lng: initialLocation.lng },
        map: mapInstance,
        draggable: true,
        title: 'Selected Location'
      });

      initialMarker.addListener('dragend', () => {
        const position = initialMarker.getPosition();
        if (position) {
          handleLocationSelect(position.lat(), position.lng());
        }
      });

      setMarker(initialMarker);
      mapInstance.setCenter({ lat: initialLocation.lat, lng: initialLocation.lng });
    }
  }, [initialLocation]);

  const handleLocationSelect = async (lat: number, lng: number) => {
    if (!geocoder) return;

    try {
      const response = await geocoder.geocode({
        location: { lat, lng }
      });

      if (response.results && response.results.length > 0) {
        const address = response.results[0].formatted_address;
        const location = { lat, lng, address };
        
        setSelectedLocation(location);
        setSearchInput(address);
        onLocationSelect(location);

        // Update marker position
        if (marker) {
          marker.setPosition({ lat, lng });
        } else if (map) {
          const newMarker = new google.maps.Marker({
            position: { lat, lng },
            map: map,
            draggable: true,
            title: 'Selected Location'
          });

          newMarker.addListener('dragend', () => {
            const position = newMarker.getPosition();
            if (position) {
              handleLocationSelect(position.lat(), position.lng());
            }
          });

          setMarker(newMarker);
        }

        // Center map on selected location
        if (map) {
          map.panTo({ lat, lng });
        }
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      toast.error('Unable to get address for this location');
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by this browser');
      return;
    }

    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        handleLocationSelect(latitude, longitude);
        setIsGettingLocation(false);
        toast.success('Current location captured!');
      },
      (error) => {
        setIsGettingLocation(false);
        console.error('Geolocation error:', error);
        
        switch(error.code) {
          case error.PERMISSION_DENIED:
            toast.error('Location access denied. Please enable location permissions.');
            break;
          case error.POSITION_UNAVAILABLE:
            toast.error('Location information unavailable.');
            break;
          case error.TIMEOUT:
            toast.error('Location request timed out.');
            break;
          default:
            toast.error('Unable to get current location.');
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  };

  const searchLocation = async () => {
    if (!searchInput.trim() || !map || !geocoder) return;

    try {
      const response = await geocoder.geocode({
        address: searchInput
      });

      if (response.results && response.results.length > 0) {
        const result = response.results[0];
        const location = result.geometry.location;
        const lat = location.lat();
        const lng = location.lng();
        const address = result.formatted_address;

        const selectedLoc = { lat, lng, address };
        setSelectedLocation(selectedLoc);
        setSearchInput(address);
        onLocationSelect(selectedLoc);

        // Update marker position
        if (marker) {
          marker.setPosition({ lat, lng });
        } else {
          const newMarker = new google.maps.Marker({
            position: { lat, lng },
            map: map,
            draggable: true,
            title: 'Selected Location'
          });

          newMarker.addListener('dragend', () => {
            const position = newMarker.getPosition();
            if (position) {
              handleLocationSelect(position.lat(), position.lng());
            }
          });

          setMarker(newMarker);
        }

        // Center map on found location
        map.setCenter({ lat, lng });
        map.setZoom(16);
      } else {
        toast.error('Location not found. Please try a different search term.');
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      toast.error('Unable to search for location');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchLocation();
    }
  };

  return (
    <div className="space-y-4">
      {/* Search and Controls */}
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            className="w-full"
          />
        </div>
        <Button 
          variant="outline" 
          onClick={searchLocation}
          disabled={!searchInput.trim()}
        >
          <Search className="size-4" />
        </Button>
        <Button 
          variant="outline"
          onClick={getCurrentLocation}
          disabled={isGettingLocation}
        >
          {isGettingLocation ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Navigation className="size-4" />
          )}
        </Button>
      </div>

      {/* Map */}
      <Card>
        <CardContent className="p-0">
          <GoogleMap
            center={selectedLocation || GOOGLE_MAPS_CONFIG.defaultCenter}
            zoom={selectedLocation ? 16 : GOOGLE_MAPS_CONFIG.defaultZoom}
            height="300px"
            onMapLoad={onMapLoad}
            className="rounded-lg overflow-hidden"
          >
            {/* Instructions */}
            <div className="absolute top-4 left-4 bg-white p-2 rounded shadow-sm z-10 max-w-48">
              <div className="text-xs text-gray-600">
                Click on the map or drag the marker to select a location
              </div>
            </div>
          </GoogleMap>
        </CardContent>
      </Card>

      {/* Selected Location Info */}
      {selectedLocation && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-3">
            <div className="flex items-start gap-2">
              <MapPin className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-sm font-medium text-green-800">Selected Location</div>
                <div className="text-xs text-green-700">{selectedLocation.address}</div>
                <div className="text-xs text-green-600 mt-1">
                  Coordinates: {selectedLocation.lat.toFixed(6)}, {selectedLocation.lng.toFixed(6)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}