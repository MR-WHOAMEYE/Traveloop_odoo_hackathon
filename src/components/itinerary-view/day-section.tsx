import * as React from "react";
import { Activity, ActivityItem } from "./activity-item";
import { TravelDayCard, TravelInfo } from "./travel-day-card";
import { motion } from "framer-motion";

export interface DayData {
  id: string;
  dayNumber: number;
  city: string;
  dateStr: string;
  activities: Activity[];
  travel?: TravelInfo;
}

export function DaySection({ day, itemVariants }: { day: DayData, itemVariants: any }) {
  return (
    <motion.section 
      id={day.id}
      variants={itemVariants}
      className="mb-8 scroll-mt-[120px]"
    >
      {/* Day Header - Sticky */}
      <div className="sticky top-[56px] z-20 bg-bg-primary/95 backdrop-blur border-b border-border-subtle py-3 px-4 sm:px-6 shadow-sm mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-accent-primary tracking-widest uppercase">
            Day {day.dayNumber}
          </span>
          <span className="text-border-subtle h-4 w-px block" />
          <h3 className="text-base font-semibold text-text-primary">
            {day.city}
          </h3>
        </div>
        <span className="text-xs text-text-muted font-medium">
          {day.dateStr}
        </span>
      </div>

      <div className="px-4 sm:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.05 } }
          }}
        >
          {day.activities.map((act, idx) => (
            <ActivityItem 
              key={act.id} 
              activity={act} 
              isLast={idx === day.activities.length - 1} 
            />
          ))}
        </motion.div>
      </div>

      {day.travel && (
        <TravelDayCard travel={day.travel} />
      )}
    </motion.section>
  );
}
