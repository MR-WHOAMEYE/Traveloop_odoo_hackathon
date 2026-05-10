import * as React from "react";
import { Plus } from "lucide-react";
import { ActivityItem, ActivityData } from "./activity-item";

export interface DayData {
  id: string;
  label: string; // e.g. "Day 1 — Mon, Mar 15"
  activities: ActivityData[];
}

export function DayBlock({ day }: { day: DayData }) {
  return (
    <div className="relative pl-3 mt-4 border-l-2 border-border-subtle ml-3 space-y-2">
      <div className="inline-block px-3 py-1 bg-bg-tertiary rounded-full text-xs font-medium text-text-secondary -ml-[25px] border border-bg-secondary w-max">
        {day.label}
      </div>
      
      <div className="py-2">
        {day.activities.map(act => (
          <ActivityItem key={act.id} activity={act} />
        ))}
      </div>
      
      <div className="pl-14">
        <button className="flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text-primary transition-colors py-1.5 px-2 rounded-md hover:bg-bg-tertiary">
          <Plus className="w-3.5 h-3.5" />
          Add Activity
        </button>
      </div>
    </div>
  );
}
