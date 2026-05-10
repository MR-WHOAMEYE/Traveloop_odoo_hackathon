"use client";

import * as React from "react";
import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  MapControls,
  MapRoute,
} from "@/src/components/ui/map";
import { Activity } from "./activity-item";

interface MapViewModeProps {
  center: [number, number];
  zoom: number;
  routeCoords: [number, number][];
  activities: Activity[];
  onClose: () => void;
}

export function MapViewMode({ center, zoom, routeCoords, activities, onClose }: MapViewModeProps) {
  return (
    <div className="fixed inset-0 z-50 bg-bg-primary">
      <Map center={center} zoom={zoom}>
        {/* Full route line */}
        <MapRoute 
          coordinates={routeCoords} 
          color="#3B82F6" 
          lineWidth={3} 
          opacity={0.7} 
        />
        
        {/* Activity-level markers (not just stops) */}
        {activities.map((activity) => (
          <MapMarker key={activity.id} longitude={activity.lng} latitude={activity.lat}>
            <MarkerContent>
              <div className={`
                w-3 h-3 rounded-full border border-white shadow hover:scale-125 transition-transform
                ${activity.category === 'food' ? 'bg-amber-500' : 
                  activity.category === 'sightseeing' ? 'bg-emerald-500' : 
                  activity.category === 'transport' ? 'bg-gray-500' : 
                  activity.category === 'nightlife' ? 'bg-purple-500' : 
                  activity.category === 'shopping' ? 'bg-pink-500' : 'bg-teal-500'}
              `} />
            </MarkerContent>
            <MarkerPopup className="w-48 p-3">
              <p className="text-sm font-semibold text-text-primary mb-1 leading-tight">{activity.name}</p>
              <p className="text-xs text-text-muted">{activity.time} • {activity.cost > 0 ? `$${activity.cost}` : 'Free'}</p>
              <p className="text-xs text-text-muted capitalize mt-1 border-t border-border-subtle pt-1">{activity.category}</p>
            </MarkerPopup>
          </MapMarker>
        ))}
        
        <MapControls position="bottom-right" showZoom showCompass showFullscreen showLocate />
      </Map>
      
      {/* Bottom sheet handle to return to timeline */}
      <button 
        onClick={onClose}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-bg-secondary/90 backdrop-blur-md px-5 py-2.5 rounded-full text-sm font-medium text-text-primary shadow-lg border border-border-subtle hover:bg-bg-tertiary transition-colors"
      >
        Back to Timeline
      </button>
    </div>
  );
}
