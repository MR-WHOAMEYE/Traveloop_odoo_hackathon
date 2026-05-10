import * as React from "react";
import { Sparkles, Calendar } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Map, MapMarker, MapRoute } from "@/src/components/ui/map";
import { mockTrips } from "@/src/data/mock-trips";

export function HeroSection({ onOpenAiDrawer }: { onOpenAiDrawer: () => void }) {
  const upcomingTrip = mockTrips.find(t => t.status === 'upcoming');
  const coordinates = upcomingTrip?.stops.map(stop => [stop.lng, stop.lat] as [number, number]);

  return (
    <section className="relative w-full h-[360px] xl:h-[420px] rounded-2xl overflow-hidden mt-6 mb-8 group">
      {/* Background Map */}
      <div className="absolute inset-0 z-0">
        <Map
          initialViewState={{
            longitude: 138.0,
            latitude: 36.0,
            zoom: 3,
          }}
          interactive={false}
        >
          {coordinates && (
            <>
              <MapRoute coordinates={coordinates} opacity={0.3} lineWidth={2} />
              {upcomingTrip.stops.map((stop, idx) => (
                <MapMarker key={idx} longitude={stop.lng} latitude={stop.lat} size={16} />
              ))}
            </>
          )}
        </Map>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-bg-primary via-glass/80 to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 z-20 flex items-end p-6 md:p-8">
        <div className="flex flex-col gap-6 w-full max-w-3xl">
          <div className="space-y-2">
            <p className="text-sm md:text-base font-medium text-text-secondary">Welcome back, Sarah</p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-text-primary">
              Where to next?
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              className="bg-accent-ai hover:bg-accent-ai/90 text-[#1E1B4B] rounded-xl h-12 px-6 shadow-[0_0_15px_rgba(167,139,250,0.15)] hover:shadow-[0_0_24px_rgba(167,139,250,0.3)] transition-all font-semibold gap-2"
              onClick={onOpenAiDrawer}
            >
              <Sparkles className="w-5 h-5" />
              Plan with AI
            </Button>
            <Button
              variant="outline"
              className="rounded-xl h-12 px-6 border-border-subtle hover:bg-bg-tertiary transition-all gap-2"
            >
              <Calendar className="w-5 h-5 text-text-muted" />
              Plan Manually
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
