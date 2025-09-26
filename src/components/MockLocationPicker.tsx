import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { MockMap } from './MockMap';
import { MapPin, Loader2, Navigation, Search } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface MockLocationPickerProps {
  onLocationSelect: (location: { lat: number; lng: number; address: string }) => void;
  initialLocation?: { lat: number; lng: number; address: string };
  placeholder?: string;
}

export function MockLocationPicker({ 
  onLocationSelect, 
  initialLocation,
  placeholder = "Search for a location or click on the map..." 
}: MockLocationPickerProps) {
  const [searchInput, setSearchInput] = useState(initialLocation?.address || '');
  const [selectedLocation, setSelectedLocation] = useState(initialLocation || null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by this browser');
      return;
    }

    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        // Mock address generation
        const mockAddresses = [
          'MG Road, Bangalore, Karnataka 560001',
          'Brigade Road, Bangalore, Karnataka 560025',
          'Koramangala, Bangalore, Karnataka 560034',
          'Indiranagar, Bangalore, Karnataka 560038',
          'Whitefield, Bangalore, Karnataka 560066'
        ];
        const mockAddress = mockAddresses[Math.floor(Math.random() * mockAddresses.length)];
        
        const location = { lat: latitude, lng: longitude, address: mockAddress };
        setSelectedLocation(location);
        setSearchInput(mockAddress);
        onLocationSelect(location);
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

  const searchLocation = () => {
    if (!searchInput.trim()) return;

    // Mock search results
    const mockLocations = [
      { lat: 12.9716, lng: 77.5946, address: 'MG Road, Bangalore, Karnataka 560001' },
      { lat: 12.9698, lng: 77.5986, address: 'Brigade Road, Bangalore, Karnataka 560025' },
      { lat: 12.9352, lng: 77.6245, address: 'Koramangala, Bangalore, Karnataka 560034' },
      { lat: 12.9719, lng: 77.6412, address: 'Indiranagar, Bangalore, Karnataka 560038' },
      { lat: 12.9698, lng: 77.7500, address: 'Whitefield, Bangalore, Karnataka 560066' }
    ];

    // Find a location that matches the search or use a random one
    const location = mockLocations.find(loc => 
      loc.address.toLowerCase().includes(searchInput.toLowerCase())
    ) || mockLocations[Math.floor(Math.random() * mockLocations.length)];

    setSelectedLocation(location);
    setSearchInput(location.address);
    onLocationSelect(location);
    toast.success('Location found!');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchLocation();
    }
  };

  const handleMapClick = () => {
    // Simulate clicking on the map
    const randomLat = 12.9716 + (Math.random() - 0.5) * 0.1;
    const randomLng = 77.5946 + (Math.random() - 0.5) * 0.1;
    const mockAddress = `Random Location, Bangalore, Karnataka 560${Math.floor(Math.random() * 100).toString().padStart(3, '0')}`;
    
    const location = { lat: randomLat, lng: randomLng, address: mockAddress };
    setSelectedLocation(location);
    setSearchInput(mockAddress);
    onLocationSelect(location);
    toast.success('Location selected from map!');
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
        <CardContent className="p-0 relative">
          <div 
            onClick={handleMapClick}
            className="cursor-pointer"
          >
            <MockMap
              height="300px"
              className="rounded-lg overflow-hidden"
              showControls={false}
            />
          </div>
          
          {/* Instructions overlay */}
          <div className="absolute top-4 left-4 bg-white p-2 rounded shadow-sm z-10 max-w-48">
            <div className="text-xs text-gray-600">
              Click anywhere on the map to select a location
            </div>
          </div>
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