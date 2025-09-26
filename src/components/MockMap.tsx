import React from 'react';
import { MapPin, Navigation, Search, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { IssueReport } from '../types';

interface MockMapProps {
  height?: string;
  className?: string;
  reports?: IssueReport[];
  onReportSelect?: (report: IssueReport) => void;
  selectedReport?: IssueReport | null;
  showControls?: boolean;
}

export function MockMap({ 
  height = '400px', 
  className = '', 
  reports = [],
  onReportSelect,
  selectedReport,
  showControls = false 
}: MockMapProps) {
  return (
    <div 
      className={`relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg border overflow-hidden ${className}`}
      style={{ height }}
    >
      {/* Mock Map Background */}
      <div className="absolute inset-0 opacity-20">
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {/* Roads */}
          <path d="M0,150 Q100,120 200,150 T400,150" stroke="#ccc" strokeWidth="3" fill="none" />
          <path d="M200,0 Q220,100 200,200 T200,300" stroke="#ccc" strokeWidth="3" fill="none" />
          <path d="M0,80 Q150,90 300,80 T400,80" stroke="#ddd" strokeWidth="2" fill="none" />
          <path d="M0,220 Q150,210 300,220 T400,220" stroke="#ddd" strokeWidth="2" fill="none" />
          <path d="M100,0 Q110,150 100,300" stroke="#ddd" strokeWidth="2" fill="none" />
          <path d="M300,0 Q290,150 300,300" stroke="#ddd" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* API Key Warning */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-yellow-100 border border-yellow-300 text-yellow-800 px-3 py-2 rounded-md shadow-sm z-20 text-sm max-w-80 text-center">
        <div className="flex items-center gap-2 justify-center mb-1">
          <MapPin className="size-4" />
          <span className="font-medium">Demo Map</span>
        </div>
        <div className="text-xs">
          Add a Google Maps API key to enable real mapping functionality
        </div>
      </div>

      {/* Issue Markers */}
      {reports.slice(0, 15).map((report, index) => {
        const x = (Math.sin(index * 0.7) * 150) + 200;
        const y = (Math.cos(index * 0.8) * 100) + 150;
        const markerColor = 
          report.status === 'resolved' ? 'bg-green-500' :
          report.priority === 'high' || report.priority === 'critical' ? 'bg-red-500' :
          report.priority === 'medium' ? 'bg-orange-500' : 'bg-yellow-500';
        
        const isSelected = selectedReport?.id === report.id;
        
        return (
          <div
            key={report.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ left: `${x}px`, top: `${y}px` }}
            onClick={() => onReportSelect?.(report)}
          >
            <div className={`size-4 rounded-full ${markerColor} border-2 border-white shadow-lg transition-transform group-hover:scale-125 ${isSelected ? 'scale-150 ring-2 ring-blue-400' : ''}`}></div>
            
            {/* Marker Popup on Hover */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
              <div className="text-xs font-medium">{report.title}</div>
              <div className="text-xs text-gray-600">{report.category}</div>
              <div className="text-xs text-gray-500">{report.location.address.slice(0, 30)}...</div>
              {/* Arrow pointing down */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white"></div>
            </div>
          </div>
        );
      })}

      {/* Area Labels */}
      <div className="absolute bottom-16 left-8 text-sm font-medium text-gray-700 bg-white/80 px-2 py-1 rounded">
        MG Road Area
      </div>
      <div className="absolute top-16 right-16 text-sm font-medium text-gray-700 bg-white/80 px-2 py-1 rounded">
        Indiranagar
      </div>
      <div className="absolute bottom-8 right-8 text-sm font-medium text-gray-700 bg-white/80 px-2 py-1 rounded">
        Koramangala
      </div>
      <div className="absolute top-8 left-16 text-sm font-medium text-gray-700 bg-white/80 px-2 py-1 rounded">
        Brigade Road
      </div>

      {/* Mock Controls */}
      {showControls && (
        <>
          {/* Zoom Controls */}
          <div className="absolute top-4 right-4 bg-white rounded shadow-sm z-10">
            <Button variant="ghost" size="sm" className="rounded-b-none">+</Button>
            <Button variant="ghost" size="sm" className="rounded-t-none border-t">-</Button>
          </div>

          {/* Map Controls */}
          <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow-sm">
            <div className="text-xs text-gray-600">
              Showing {reports.length} issues (Demo Mode)
            </div>
          </div>
        </>
      )}
    </div>
  );
}