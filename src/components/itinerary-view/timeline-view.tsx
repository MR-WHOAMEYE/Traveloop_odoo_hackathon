import * as React from "react";
import { DayData, DaySection } from "./day-section";
import { motion } from "framer-motion";

interface TimelineViewProps {
  days: DayData[];
}

export function TimelineView({ days }: TimelineViewProps) {
  return (
    <div className="max-w-3xl mx-auto py-6">
      {days.map((day) => (
        <DaySection 
          key={day.id} 
          day={day} 
          itemVariants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } }
          }} 
        />
      ))}
    </div>
  );
}
