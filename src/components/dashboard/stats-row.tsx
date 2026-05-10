import * as React from "react";
import { Plane, MapPin, Wallet, Globe } from "lucide-react";

export function StatsRow() {
  const stats = [
    { label: "Trips Planned", value: "3", icon: Plane },
    { label: "Cities Visited", value: "12", icon: MapPin },
    { label: "Budgeted", value: "$4.2k", icon: Wallet },
    { label: "Countries", value: "2", icon: Globe },
  ];

  return (
    <div className="w-full overflow-x-auto snap-x snap-mandatory pb-4 mb-8 custom-scrollbar">
      <div className="flex gap-4 min-w-max md:min-w-0 md:justify-between">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 w-36 sm:w-48 lg:flex-1 bg-bg-secondary rounded-xl p-4 flex flex-col gap-3 snap-start"
          >
            <div className="p-2 bg-bg-tertiary rounded-lg w-fit">
              <stat.icon className="w-5 h-5 text-accent-primary" />
            </div>
            <div>
              <div className="text-2xl sm:text-[28px] font-bold font-mono text-text-primary leading-none mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-text-secondary uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
