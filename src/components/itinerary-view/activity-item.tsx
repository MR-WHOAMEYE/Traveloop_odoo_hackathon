import * as React from "react";
import { Camera, UtensilsCrossed, Bus, Wine, ShoppingBag, Wind, StickyNote, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface Activity {
  id: string;
  time: string;
  name: string;
  location: string;
  duration: string;
  category: "sightseeing" | "food" | "transport" | "nightlife" | "shopping" | "relaxation";
  cost: number;
  note?: string;
  lat: number;
  lng: number;
}

const icons = {
  sightseeing: { icon: Camera, color: "text-emerald-500" },
  food: { icon: UtensilsCrossed, color: "text-amber-500" },
  transport: { icon: Bus, color: "text-gray-500" },
  nightlife: { icon: Wine, color: "text-purple-500" },
  shopping: { icon: ShoppingBag, color: "text-pink-500" },
  relaxation: { icon: Wind, color: "text-teal-500" }, // standard lucide doesn't have Spa, Wind is okay or maybe Sun
};

export function ActivityItem({ activity, isLast }: { activity: Activity, isLast?: boolean }) {
  const [noteOpen, setNoteOpen] = React.useState(false);
  const { icon: Icon, color } = icons[activity.category];

  return (
    <motion.div 
      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
      className="flex group"
    >
      {/* Time col */}
      <div className="w-[60px] shrink-0 pt-1 text-right pr-4">
        <span className="font-mono text-sm text-text-muted">{activity.time}</span>
      </div>

      {/* Center line col */}
      <div className="relative flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-subtle flex items-center justify-center shrink-0 z-10 group-hover:border-border-active transition-colors">
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
        {!isLast && <div className="w-[1px] h-full bg-border-subtle group-hover:bg-border-active transition-colors my-1" />}
      </div>

      {/* Content col */}
      <div className="flex-1 pl-4 pb-6 pt-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="text-base font-semibold text-text-primary leading-tight">{activity.name}</h4>
            <div className="flex items-center gap-2 mt-1 text-xs text-text-muted">
              <span>{activity.location}</span>
              <span>•</span>
              <span>{activity.duration}</span>
              <span className="capitalize hidden sm:inline">• {activity.category}</span>
            </div>
          </div>
          
          <div className="text-right shrink-0">
            {activity.cost > 0 ? (
              <span className="font-mono text-sm font-medium text-text-primary">${activity.cost}</span>
            ) : (
              <span className="font-mono text-sm font-semibold text-emerald-500 uppercase">Free</span>
            )}
          </div>
        </div>

        {activity.note && (
          <div className="mt-3">
            <button 
              onClick={() => setNoteOpen(!noteOpen)}
              className="flex items-center gap-1.5 text-xs font-medium text-accent-ai hover:brightness-110 transition-all bg-accent-ai/10 px-2.5 py-1.5 rounded-md"
            >
              <StickyNote className="w-3.5 h-3.5" />
              View Note
              <ChevronDown className={`w-3.5 h-3.5 ml-1 transition-transform duration-300 ${noteOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {noteOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 text-sm text-text-secondary bg-bg-secondary p-3 rounded-lg border border-border-subtle">
                    {activity.note}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}
