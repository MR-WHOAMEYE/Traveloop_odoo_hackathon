import * as React from "react"
import { Plane, Globe, MapPin, Calendar, Sparkles } from "lucide-react"

interface Stats {
  trips: number;
  countries: number;
  cities: number;
  days: number;
}

export function TravelStats({ stats }: { stats: Stats }) {
  return (
    <div className="mt-6">
      <div className="w-full overflow-x-auto pb-2 snap-x custom-scrollbar">
        <div className="flex md:grid md:grid-cols-4 gap-4 min-w-max md:min-w-0 px-1">
          {[
            { label: "Trips", value: stats.trips, icon: Plane },
            { label: "Countries", value: stats.countries, icon: Globe },
            { label: "Cities", value: stats.cities, icon: MapPin },
            { label: "Days", value: stats.days, icon: Calendar },
          ].map((stat, i) => (
            <div key={i} className="bg-bg-secondary border border-border-subtle rounded-xl p-4 flex-1 text-center min-w-[120px] snap-center">
              <stat.icon className="w-5 h-5 mx-auto text-text-muted mb-2" />
              <div className="text-2xl font-bold font-mono text-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-text-secondary uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 bg-accent-ai/10 border border-accent-ai/20 rounded-lg py-3 px-4 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-accent-ai shrink-0 mt-0.5" />
        <p className="text-[13px] text-accent-ai font-medium">
          You prefer 4-day city hops over beach stays. Your optimal trip length is 6–8 days.
        </p>
      </div>
    </div>
  );
}
