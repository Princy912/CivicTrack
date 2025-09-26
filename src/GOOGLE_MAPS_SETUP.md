# Google Maps API Setup Instructions

## Current Status
⚠️ **Demo Mode Active** - The application is currently running with a mock map interface because no valid Google Maps API key is configured.

## Getting a Google Maps API Key

To enable real Google Maps functionality, you need to:

### 1. Create a Google Cloud Project
1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable billing for your project (required for Maps API)

### 2. Enable Required APIs
Enable these APIs in your Google Cloud Console:
- **Maps JavaScript API** (for displaying maps)
- **Places API** (for location search and autocomplete)
- **Geocoding API** (for address lookups)

### 3. Create API Key
1. Go to **APIs & Services > Credentials**
2. Click **+ CREATE CREDENTIALS > API Key**
3. Copy your new API key (starts with `AIza...`)

### 4. Configure API Key Restrictions (Recommended)
1. Click on your API key to edit it
2. Under **Application restrictions**, choose **HTTP referrers**
3. Add your domain(s):
   - `localhost:*` (for development)
   - `your-domain.com/*` (for production)
4. Under **API restrictions**, select **Restrict key** and choose:
   - Maps JavaScript API
   - Places API
   - Geocoding API

### 5. Update Your Project
Replace the placeholder in `/config/maps.ts`:

```typescript
export const GOOGLE_MAPS_CONFIG = {
  apiKey: 'YOUR_ACTUAL_API_KEY_HERE', // Replace this line
  version: 'weekly',
  libraries: ['places', 'geometry'] as const,
  defaultCenter: { lat: 12.9716, lng: 77.5946 },
  defaultZoom: 12
};
```

## API Usage and Costs
- Google Maps offers $200 of free usage per month
- Monitor your usage in the Google Cloud Console
- Set up billing alerts to avoid unexpected charges

## Features Enabled with Real API Key
✅ **Interactive Google Maps with real satellite/street view**  
✅ **Real-time location search and autocomplete**  
✅ **Accurate geocoding and reverse geocoding**  
✅ **Drag-and-drop marker positioning**  
✅ **Street view integration**  

## Current Demo Features
📍 **Mock interactive map with simulated markers**  
📍 **GPS location detection (uses browser geolocation)**  
📍 **Address search simulation**  
📍 **Click-to-select location functionality**  

---

**Note**: The key you provided (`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`) appears to be a GitHub personal access token, not a Google Maps API key. Google Maps API keys typically start with `AIza` and are 39 characters long.