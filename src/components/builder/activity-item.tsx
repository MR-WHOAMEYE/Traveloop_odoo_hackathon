import * as React from "react";
import { Camera, UtensilsCrossed, Bus, GlassWater } from "lucide-react";

export interface ActivityData {
  id: string;
  time: string;
  name: string;
  cost: number;
  category: "food" | "sightseeing" | "transport" | "nightlife";
}

const icons = {
  food: UtensilsCrossed,
  sightseeing: Camera,
  transport: Bus,
  nightlife: GlassWater
};

export function ActivityItem({ activity }: { activity: ActivityData }) {
  const Icon = icons[activity.category];
  
  return (
    <div className="flex items-center gap-3 py-1.5 group">
      <div className="w-10 text-right shrink-0">
        <span className="font-mono text-xs text-text-muted">{activity.time}</span>
      </div>
      
      <div className="w-2 h-2 rounded-full bg-border-active ml-0.5 shrink-0" />
      
      <div className="flex-1 flex items-center justify-between bg-bg-primary/50 group-hover:bg-bg-tertiary transition-colors rounded-lg px-3 py-2 -ml-2">
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-text-muted shrink-0" />
          <span className="text-sm text-text-primary font-medium">{activity.name}</span>
        </div>
        
        {activity.cost > 0 ? (
           <span className="font-mono text-xs text-text-secondary">${activity.cost}</span>
        ) : (
           <span className="font-mono text-[10px] text-text-muted uppercase">Free</span>
        )}
      </div>
    </div>
  );
}
