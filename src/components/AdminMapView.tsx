import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { GoogleMap } from './GoogleMap';
import { IssueReport } from '../types';
import { Download, MapPin, Filter } from 'lucide-react';
import { GOOGLE_MAPS_CONFIG, ISSUE_MARKER_COLORS } from '../config/maps';

interface AdminMapViewProps {
  reports: IssueReport[];
  onReportSelect: (report: IssueReport) => void;
  selectedReport?: IssueReport | null;
}

export function AdminMapView({ reports, onReportSelect, selectedReport }: AdminMapViewProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [markers, setMarkers] = useState<google.maps.Marker[]>([]);
  const [infoWindow, setInfoWindow] = useState<google.maps.InfoWindow | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [filteredReports, setFilteredReports] = useState<IssueReport[]>(reports);

  // Filter reports based on selected category
  useEffect(() => {
    const filtered = filter === 'all' 
      ? reports 
      : reports.filter(report => report.category === filter);
    setFilteredReports(filtered);
  }, [reports, filter]);

  const getMarkerColor = (report: IssueReport): string => {
    if (report.status === 'resolved') return ISSUE_MARKER_COLORS.resolved;
    return ISSUE_MARKER_COLORS[report.priority] || ISSUE_MARKER_COLORS.low;
  };

  const createMarkerContent = (report: IssueReport): string => {
    const color = getMarkerColor(report);
    return `
      <div style="
        width: 20px;
        height: 20px;
        background-color: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        cursor: pointer;
      "></div>
    `;
  };

  const createInfoWindowContent = (report: IssueReport): string => {
    const statusColor = getMarkerColor(report);
    return `
      <div style="max-width: 300px; padding: 10px;">
        <h3 style="margin: 0 0 8px 0; font-weight: 600; color: #1f2937;">${report.title}</h3>
        <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px;">${report.description.slice(0, 100)}...</p>
        <div style="display: flex; gap: 8px; margin-bottom: 8px;">
          <span style="
            background-color: ${statusColor};
            color: white;
            padding: 2px 8px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 500;
          ">${report.priority}</span>
          <span style="
            background-color: #f3f4f6;
            color: #374151;
            padding: 2px 8px;
            border-radius: 12px;
            font-size: 12px;
            border: 1px solid #d1d5db;
          ">${report.category}</span>
        </div>
        <p style="margin: 0; color: #6b7280; font-size: 12px;">📍 ${report.location.address}</p>
        <p style="margin: 4px 0 0 0; color: #6b7280; font-size: 12px;">📅 ${new Date(report.createdAt).toLocaleDateString()}</p>
      </div>
    `;
  };

  const onMapLoad = useCallback((mapInstance: google.maps.Map) => {
    setMap(mapInstance);
    
    // Create info window
    const infoWindowInstance = new google.maps.InfoWindow();
    setInfoWindow(infoWindowInstance);
  }, []);

  // Update markers when reports or map changes
  useEffect(() => {
    if (!map || !window.google) return;

    // Clear existing markers
    markers.forEach(marker => marker.setMap(null));
    
    const newMarkers: google.maps.Marker[] = [];

    filteredReports.forEach(report => {
      // Create custom marker using AdvancedMarkerElement if available, otherwise use standard marker
      const marker = new google.maps.Marker({
        position: { lat: report.location.lat, lng: report.location.lng },
        map: map,
        title: report.title,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="8" fill="${getMarkerColor(report)}" stroke="white" stroke-width="3"/>
            </svg>
          `)}`,
          scaledSize: new google.maps.Size(24, 24),
          anchor: new google.maps.Point(12, 12)
        }
      });

      // Add click listener to marker
      marker.addListener('click', () => {
        if (infoWindow) {
          infoWindow.setContent(createInfoWindowContent(report));
          infoWindow.open(map, marker);
        }
        onReportSelect(report);
      });

      newMarkers.push(marker);
    });

    setMarkers(newMarkers);

    // Adjust map bounds to fit all markers
    if (newMarkers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      newMarkers.forEach(marker => {
        const position = marker.getPosition();
        if (position) {
          bounds.extend(position);
        }
      });
      map.fitBounds(bounds);
      
      // Ensure zoom doesn't get too high for single markers
      const listener = google.maps.event.addListener(map, 'idle', () => {
        if (map.getZoom() && map.getZoom()! > 16) {
          map.setZoom(16);
        }
        google.maps.event.removeListener(listener);
      });
    }
  }, [map, filteredReports, infoWindow, onReportSelect, markers]);

  // Highlight selected report marker
  useEffect(() => {
    if (!selectedReport || !map) return;

    const selectedMarker = markers.find((marker, index) => 
      filteredReports[index]?.id === selectedReport.id
    );

    if (selectedMarker && infoWindow) {
      infoWindow.setContent(createInfoWindowContent(selectedReport));
      infoWindow.open(map, selectedMarker);
      
      // Center map on selected marker
      const position = selectedMarker.getPosition();
      if (position) {
        map.panTo(position);
      }
    }
  }, [selectedReport, markers, filteredReports, map, infoWindow]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <MapPin className="size-5 text-blue-500" />
              Live Issue Map
            </span>
            <div className="flex gap-2">
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Issues</SelectItem>
                  <SelectItem value="pothole">Potholes</SelectItem>
                  <SelectItem value="garbage">Garbage</SelectItem>
                  <SelectItem value="streetlight">Street Lights</SelectItem>
                  <SelectItem value="water_leak">Water Leaks</SelectItem>
                  <SelectItem value="traffic_signal">Traffic Signals</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="size-4 mr-2" />
                Export
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <GoogleMap
              center={GOOGLE_MAPS_CONFIG.defaultCenter}
              zoom={GOOGLE_MAPS_CONFIG.defaultZoom}
              height="500px"
              onMapLoad={onMapLoad}
              className="border rounded-lg"
              fallbackProps={{
                reports: filteredReports,
                onReportSelect: onReportSelect,
                selectedReport: selectedReport,
                showControls: true
              }}
            >
              {/* Legend */}
              <div className="absolute top-4 left-4 bg-white p-3 rounded shadow-lg z-10 max-w-48">
                <h4 className="font-medium mb-2 text-sm">Issue Status</h4>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-red-500"></div>
                    <span>Critical/High Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-orange-500"></div>
                    <span>Medium Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-gray-500"></div>
                    <span>Low Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-green-500"></div>
                    <span>Resolved</span>
                  </div>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow-sm z-10">
                <div className="text-xs text-gray-600">
                  Showing {filteredReports.length} issues
                  {filter !== 'all' && ` (${filter} category)`}
                </div>
              </div>
            </GoogleMap>
          </div>
        </CardContent>
      </Card>

      {/* Map Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Issues</p>
                <p className="text-2xl font-bold text-blue-600">{filteredReports.length}</p>
              </div>
              <MapPin className="size-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">High Priority</p>
                <p className="text-2xl font-bold text-red-600">
                  {filteredReports.filter(r => r.priority === 'high' || r.priority === 'critical').length}
                </p>
              </div>
              <div className="size-8 rounded-full bg-red-500"></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-orange-600">
                  {filteredReports.filter(r => r.status === 'in_progress').length}
                </p>
              </div>
              <div className="size-8 rounded-full bg-orange-500"></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-green-600">
                  {filteredReports.filter(r => r.status === 'resolved').length}
                </p>
              </div>
              <div className="size-8 rounded-full bg-green-500"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}