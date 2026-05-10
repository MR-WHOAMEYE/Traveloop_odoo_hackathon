import * as React from "react";
import { DayData } from "./day-section";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ActivityItem } from "./activity-item";

export function CompactView({ days }: { days: DayData[] }) {
  const [expandedDay, setExpandedDay] = React.useState<string | null>(null);

  return (
    <div className="max-w-3xl mx-auto py-6 px-4 sm:px-6">
      <div className="space-y-4">
        {days.map((day) => {
          const isExpanded = expandedDay === day.id;
          const totalCost = day.activities.reduce((acc, a) => acc + a.cost, 0) + (day.travel?.cost || 0);
          
          return (
            <motion.div 
              key={day.id}
              className="bg-bg-secondary rounded-xl border border-border-subtle overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <button
                onClick={() => setExpandedDay(isExpanded ? null : day.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-bg-tertiary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-accent-primary bg-accent-primary/10 px-2 py-1 rounded capitalize tracking-wider">
                    Day {day.dayNumber}
                  </span>
                  <div className="text-left">
                    <h3 className="text-sm font-semibold text-text-primary">{day.city}</h3>
                    <p className="text-xs text-text-muted">{day.activities.length} activities • {day.dateStr}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-medium text-text-secondary">${totalCost}</span>
                  <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-4 border-t border-border-subtle bg-bg-primary">
                      {day.activities.map((act, idx) => (
                        <ActivityItem key={act.id} activity={act} isLast={idx === day.activities.length - 1} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
