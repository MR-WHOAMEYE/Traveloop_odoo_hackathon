import * as React from "react";
import { MapPin, Calendar, MoreVertical } from "lucide-react";
import { Trip } from "@/src/data/mock-trips";
import { Map, MapMarker, MapRoute } from "@/src/components/ui/map";

export function TripCard({ trip }: { trip: Trip; key?: React.Key }) {
  const showMapPreview = trip.status === 'upcoming' || trip.status === 'previous';
  const firstStop = trip.stops[0];
  const coordinates = trip.stops.map(stop => [stop.lng, stop.lat] as [number, number]);

  const progress = trip.budgetTotal > 0 ? Math.min(100, Math.round((trip.budgetSpent / trip.budgetTotal) * 100)) : 0;

  return (
    <div className="flex-shrink-0 w-[280px] lg:w-[320px] bg-bg-secondary rounded-2xl overflow-hidden snap-start relative group shadow-sm border border-border-subtle hover:border-border-active transition-colors">
      <button className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-bg-primary/50 backdrop-blur-md text-text-primary hover:bg-bg-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
        <MoreVertical className="w-4 h-4" />
      </button>

      {/* Top Half: Map or Image */}
      <div className="h-[160px] relative bg-bg-tertiary">
        {showMapPreview && firstStop ? (
          <Map
            initialViewState={{
              longitude: firstStop.lng,
              latitude: firstStop.lat,
              zoom: 4,
            }}
            interactive={false}
          >
            <MapRoute coordinates={coordinates} opacity={0.6} lineWidth={2} color="var(--color-accent-primary)" />
            {trip.stops.map((stop, idx) => (
              <MapMarker key={idx} longitude={stop.lng} latitude={stop.lat} size={14} />
            ))}
          </Map>
        ) : (
          <img
            src={trip.coverImage || "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=400&fit=crop"}
            alt={trip.name}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Bottom Half: Details */}
      <div className="p-4 flex flex-col gap-3">
        <h3 className="text-base font-semibold text-text-primary tracking-tight">{trip.name}</h3>
        
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(trip.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - {new Date(trip.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <MapPin className="w-3.5 h-3.5" />
            <span>{trip.stops.length} stop{trip.stops.length > 1 ? 's' : ''}</span>
          </div>
        </div>

        {trip.status === 'upcoming' && (
          <div className="mt-2 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-text-muted">Readiness</span>
              <span className="text-accent-primary font-medium">{progress}%</span>
            </div>
            <div className="w-full h-1 bg-bg-tertiary rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent-primary rounded-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="mt-2">
          <span className="inline-block px-2 py-1 bg-bg-tertiary text-text-secondary text-[10px] font-medium uppercase tracking-wider rounded-full">
            ${trip.budgetSpent} / ${trip.budgetTotal}
          </span>
        </div>
      </div>
    </div>
  );
}
