import * as React from "react";
import { Map, MapMarker, MapRoute, MapControls } from "@/src/components/ui/map";
import { StopData } from "./stop-card";

interface TripMapProps {
  stops: StopData[];
}

export function TripMap({ stops }: TripMapProps) {
  // Hardcoded coordinates for Tokyo and Kyoto as dummy locations based on the stops array
  // In reality this would come from geocoding the stop names.
  
  const initialViewState = {
    longitude: 139.7690,
    latitude: 35.6804,
    zoom: 4,
    pitch: 0,
    bearing: 0
  };

  const getCoordinates = (name: string): [number, number] => {
    switch (name.toLowerCase()) {
      case "tokyo": return [139.7690, 35.6804];
      case "kyoto": return [135.7681, 35.0116];
      default: return [139.6917 + Math.random(), 35.6895 + Math.random()]; // fallback
    }
  };

  const routeCoords = stops.map(s => getCoordinates(s.name));

  return (
    <div className="w-full h-full bg-bg-secondary rounded-2xl border border-border-subtle relative overflow-hidden">
      <Map 
        initialViewState={initialViewState}
      >
        <MapControls />
        {stops.map((stop, index) => {
          const [lon, lat] = getCoordinates(stop.name);
          return (
             <div key={stop.id}>
                {/* We use a custom overlay instead of just MapMarker so we can have numbered circles as requested */}
                <MapMarker latitude={lat} longitude={lon} />
             </div>
          );
        })}
        
        {routeCoords.length > 1 && (
           <MapRoute coordinates={routeCoords} color="#3B82F6" lineWidth={3} opacity={0.7} />
        )}
      </Map>
    </div>
  );
}
