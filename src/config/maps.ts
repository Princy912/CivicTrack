// Google Maps API Configuration
export const GOOGLE_MAPS_CONFIG = {
  // TODO: Replace with your actual Google Maps API key
  // Get one from: https://console.developers.google.com/apis/credentials
  apiKey: 'YOUR_GOOGLE_MAPS_API_KEY_HERE',
  version: 'weekly',
  libraries: ['places', 'geometry'] as const,
  // Default map center (Bangalore)
  defaultCenter: { lat: 12.9716, lng: 77.5946 },
  defaultZoom: 12
};

// Check if we have a valid API key
export const hasValidApiKey = () => {
  return GOOGLE_MAPS_CONFIG.apiKey && 
         GOOGLE_MAPS_CONFIG.apiKey !== 'YOUR_GOOGLE_MAPS_API_KEY_HERE' &&
         !GOOGLE_MAPS_CONFIG.apiKey.startsWith('ghp_'); // GitHub token check
};

// Map styling options
export const MAP_STYLES = [
  {
    featureType: 'poi.business',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }]
  },
  {
    featureType: 'transit',
    elementType: 'labels.icon',
    stylers: [{ visibility: 'off' }]
  }
];

// Marker colors for different issue priorities
export const ISSUE_MARKER_COLORS = {
  critical: '#EF4444',
  high: '#F59E0B', 
  medium: '#F59E0B',
  low: '#6B7280',
  resolved: '#10B981'
} as const;