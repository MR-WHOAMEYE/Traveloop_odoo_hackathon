import * as React from "react";
import { GripVertical, MoreVertical } from "lucide-react";
import { DayBlock, DayData } from "./day-block";
import { AiSuggestions } from "./ai-suggestions";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/src/lib/utils";

export interface StopData {
  id: string;
  name: string;
  days: DayData[];
  budget: { spent: number; max: number };
}

interface StopCardProps {
  stop: StopData;
  index: number;
}

export function StopCard({ stop, index }: StopCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stop.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const budgetPercent = Math.min((stop.budget.spent / stop.budget.max) * 100, 100);

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      className={cn(
        "bg-bg-secondary rounded-xl p-4 mb-4 border border-border-subtle transition-all",
        isDragging && "opacity-90 shadow-xl border-accent-primary scale-[1.02] rotate-1 z-50",
        !isDragging && "hover:border-border-active"
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3">
          <button 
            className="text-text-muted hover:text-text-primary cursor-grab active:cursor-grabbing p-1 -ml-2 select-none"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-accent-primary/20 text-accent-primary text-xs font-bold font-mono">
              {index + 1}
            </span>
            <h2 className="text-base font-semibold text-text-primary">{stop.name}</h2>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="hidden sm:block px-2.5 py-1 bg-bg-tertiary rounded-lg text-xs text-text-secondary border border-border-subtle">
            Mar 15 - 18
          </div>
          <button className="p-1.5 text-text-muted hover:text-text-primary rounded-md hover:bg-bg-tertiary transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-4">
        {stop.days.map((day) => (
          <DayBlock key={day.id} day={day} />
        ))}
      </div>

      <AiSuggestions />

      <div className="mt-4 pt-4 border-t border-border-subtle">
        <div className="flex justify-between items-center mb-1.5 px-1">
          <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">Stop Budget</span>
          <span className="text-xs font-mono text-text-muted">${stop.budget.spent} / ${stop.budget.max}</span>
        </div>
        <div className="w-full h-1 bg-bg-tertiary rounded-full overflow-hidden">
          <div className="h-full bg-accent-primary transition-all duration-500" style={{ width: `${budgetPercent}%` }} />
        </div>
      </div>
    </div>
  );
}
