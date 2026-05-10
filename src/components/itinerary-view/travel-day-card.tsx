import * as React from "react";
import { Plane, Train } from "lucide-react";

export interface TravelInfo {
  type: "flight" | "train";
  destination: string;
  details: string;
  cost: number;
}

export function TravelDayCard({ travel }: { travel: TravelInfo }) {
  const Icon = travel.type === "flight" ? Plane : Train;
  
  return (
    <div className="flex my-6 ml-[60px] pl-4 sm:pl-[24px]">
      <div className="flex-1 bg-bg-secondary border border-dashed border-border-subtle rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent-primary/10 text-accent-primary flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-text-primary">Travel to {travel.destination}</h4>
            <p className="text-xs text-text-muted mt-0.5">{travel.details}</p>
          </div>
        </div>
        <div className="font-mono text-sm font-medium text-text-secondary sm:text-right">
          ${travel.cost}
        </div>
      </div>
    </div>
  );
}
