import * as React from "react";
import { DayData } from "./day-section";

interface QuickNavProps {
  days: DayData[];
  activeDayId: string;
  onDayClick: (id: string) => void;
}

export function QuickNav({ days, activeDayId, onDayClick }: QuickNavProps) {
  return (
    <>
      {/* Desktop Quick Nav (Right fixed) */}
      <div className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col gap-2 z-40 bg-bg-primary/80 backdrop-blur-md p-2 rounded-2xl border border-border-subtle shadow-sm">
        {days.map((day) => (
          <button
            key={day.id}
            onClick={() => onDayClick(day.id)}
            className={`w-10 h-10 rounded-xl font-mono text-sm flex items-center justify-center transition-all duration-200 ${
              activeDayId === day.id
                ? "bg-accent-primary text-[#0F0F0F] scale-110 shadow-md font-bold"
                : "text-text-muted hover:bg-bg-tertiary hover:text-text-primary"
            }`}
          >
            D{day.dayNumber}
          </button>
        ))}
      </div>

      {/* Mobile/Tablet Quick Nav (Bottom fixed) */}
      <div className="xl:hidden fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-40 bg-bg-primary/95 backdrop-blur-xl p-1.5 rounded-full border border-border-subtle shadow-lg overflow-x-auto max-w-[90vw] scrollbar-hide">
        {days.map((day) => (
          <button
            key={day.id}
            onClick={() => onDayClick(day.id)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full font-mono text-xs transition-all duration-200 ${
              activeDayId === day.id
                ? "bg-accent-primary text-[#0F0F0F] font-bold"
                : "text-text-muted hover:bg-bg-tertiary hover:text-text-primary"
            }`}
          >
            D{day.dayNumber}
          </button>
        ))}
      </div>
    </>
  );
}
