"use client";

import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerLabel,
  MarkerPopup,
  MapControls,
  MapRoute,
} from "@/src/components/ui/map";

interface Stop {
  id: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  dayStart: number;
}

interface TripOverviewMapProps {
  stops: Stop[];
  activeDayId?: string;
  onJumpToDay?: (dayStart: number) => void;
}

export function TripOverviewMap({ stops, activeDayId, onJumpToDay }: TripOverviewMapProps) {
  // Build route coordinates [lng, lat] for MapRoute
  const routeCoords = stops.map((s) => [s.lng, s.lat] as [number, number]);

  // Calculate center (simple average; or use map fitBounds in real impl)
  const center: [number, number] = [
    stops.reduce((sum, s) => sum + s.lng, 0) / stops.length,
    stops.reduce((sum, s) => sum + s.lat, 0) / stops.length,
  ];

  return (
    <Map
      center={center}
      zoom={4}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Route line connecting all stops */}
      <MapRoute
        coordinates={routeCoords}
        color="#3B82F6"
        lineWidth={3}
        opacity={0.7}
      />

      {/* Stop markers */}
      {stops.map((stop) => {
        const isActive = activeDayId === stop.id;

        return (
          <MapMarker
            key={stop.id}
            longitude={stop.lng}
            latitude={stop.lat}
          >
            <MarkerContent>
              {/* Numbered marker */}
              <div
                className={`
                  flex items-center justify-center rounded-full border-2 shadow-lg transition-all duration-300
                  ${isActive 
                    ? "w-8 h-8 bg-accent-primary text-[#0F0F0F] border-white scale-110" 
                    : "w-7 h-7 bg-bg-secondary text-text-primary border-border-subtle"
                  }
                `}
              >
                <span className="text-xs font-bold">{stop.dayStart}</span>
              </div>

              {/* City label below marker */}
              <MarkerLabel position="bottom">
                <span className="bg-bg-secondary/90 backdrop-blur text-text-primary text-[10px] font-medium px-2 py-0.5 rounded-md">
                  {stop.city}
                </span>
              </MarkerLabel>
            </MarkerContent>

            {/* Popup on click */}
            <MarkerPopup className="p-0 w-56">
              <div className="relative h-24 overflow-hidden rounded-t-md">
                <img
                  src={`https://images.unsplash.com/photo-1533050487297-09b450131914?q=80&w=400&fit=crop`}
                  alt={stop.city}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-3 text-white">
                  <p className="text-sm font-semibold">{stop.city}</p>
                  <p className="text-xs opacity-80">{stop.country}</p>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs text-text-muted">
                  Day {stop.dayStart} of your trip
                </p>
                <button 
                  onClick={() => onJumpToDay?.(stop.dayStart)}
                  className="mt-2 w-full text-xs bg-accent-primary text-[#0F0F0F] font-medium py-1.5 rounded-md hover:brightness-110 transition"
                >
                  Jump to Day {stop.dayStart}
                </button>
              </div>
            </MarkerPopup>
          </MapMarker>
        );
      })}

      {/* Map controls */}
      <MapControls
        position="bottom-right"
        showZoom
        showCompass
        showFullscreen
      />
    </Map>
  );
}
