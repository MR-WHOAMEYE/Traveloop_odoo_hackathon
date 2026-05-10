import * as React from "react";
import { Calendar, MapPin, MoreVertical, Share2, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export interface TripData {
  id: string;
  title: string;
  image: string;
  dateRange: string;
  stops: number;
  budget: { spent: number; max: number };
  progress: number; // 0 to 100
  status: "ongoing" | "upcoming" | "completed" | "draft";
}

const statusConfig = {
  ongoing: { label: "Live", bg: "bg-emerald-500/20", text: "text-emerald-400", dot: true },
  upcoming: { label: "Upcoming", bg: "bg-accent-primary/20", text: "text-accent-primary", dot: false },
  completed: { label: "Completed", bg: "bg-border-active", text: "text-text-secondary", dot: false },
  draft: { label: "Draft", bg: "bg-amber-500/20", text: "text-amber-400", dot: false },
};

export function TripCardList({ trip }: { trip: TripData }) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = React.useState(false);
  const statusInfo = statusConfig[trip.status];

  const budgetPercent = Math.min((trip.budget.spent / trip.budget.max) * 100, 100);
  const budgetColor = 
    budgetPercent < 80 ? "bg-emerald-500" : 
    budgetPercent < 100 ? "bg-amber-500" : "bg-accent-danger";
    
  return (
    <motion.div 
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
      onClick={() => navigate(`/trips/${trip.id}/builder`)}
      className="group relative flex flex-col md:flex-row bg-bg-secondary rounded-2xl overflow-hidden border border-border-subtle hover:border-border-active transition-colors cursor-pointer"
    >
      {/* Left Panel: Image */}
      <div className="relative w-full md:w-[40%] h-[160px] md:h-[140px] shrink-0">
        <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md bg-black/40">
           {statusInfo.dot && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping absolute" />}
           {statusInfo.dot && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 relative" />}
           <span className={statusInfo.text}>{statusInfo.label}</span>
        </div>
      </div>

      {/* Right Panel: Info */}
      <div className="flex-1 p-4 md:p-5 flex flex-col justify-between">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-base font-semibold text-text-primary group-hover:text-accent-primary transition-colors cursor-pointer">{trip.title}</h3>
            <div className="flex items-center gap-3 text-xs text-text-muted mt-1 font-medium">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{trip.dateRange}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{trip.stops} stops</span>
            </div>
          </div>
          
          <div className="relative z-10">
            <button 
              onClick={() => setShowMenu(!showMenu)} 
              onBlur={() => setTimeout(() => setShowMenu(false), 200)}
              className="p-1.5 rounded-full hover:bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            
            <AnimatePresence>
              {showMenu && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, originTopRight: true }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 top-full mt-1 w-40 bg-bg-secondary border border-border-subtle shadow-xl rounded-xl py-1 overflow-hidden z-20 origin-top-right"
                >
                  <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-bg-tertiary">Edit</button>
                  <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-bg-tertiary">Duplicate</button>
                  <button className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-bg-tertiary flex items-center gap-2"><Share2 className="w-3.5 h-3.5" />Share</button>
                  <div className="h-px bg-border-subtle my-1" />
                  <button className="w-full text-left px-3 py-2 text-sm text-accent-danger hover:bg-accent-danger/10 flex items-center gap-2"><Trash2 className="w-3.5 h-3.5" />Delete</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {/* Budget Bar */}
          <div className="space-y-1">
             <div className="flex justify-between items-end">
                <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">Budget</span>
                <span className="text-xs font-mono text-text-muted">${trip.budget.spent.toLocaleString()} / ${trip.budget.max.toLocaleString()}</span>
             </div>
             <div className="w-full h-1 bg-bg-tertiary rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 whileInView={{ width: `${budgetPercent}%` }}
                 transition={{ duration: 0.5, ease: "easeOut" }}
                 className={`h-full ${budgetColor}`} 
               />
             </div>
          </div>
          
          {/* Progress Bar */}
          <div className="space-y-1">
             <div className="flex justify-between items-end">
                <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">Itinerary {trip.progress}% complete</span>
             </div>
             <div className="w-full h-1 bg-bg-tertiary rounded-full overflow-hidden">
               <div className="h-full bg-accent-primary" style={{ width: `${trip.progress}%` }} />
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
