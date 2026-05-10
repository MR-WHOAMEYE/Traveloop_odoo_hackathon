import * as React from "react";
import { Calendar, Sparkles, X } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onChangeStart: (val: string) => void;
  onChangeEnd: (val: string) => void;
  showNudge?: boolean;
  onAcceptNudge?: () => void;
  onDismissNudge?: () => void;
}

export function DateRangePicker({
  startDate,
  endDate,
  onChangeStart,
  onChangeEnd,
  showNudge,
  onAcceptNudge,
  onDismissNudge,
}: DateRangePickerProps) {
  const getToday = () => new Date().toISOString().split("T")[0];

  const getMinEndDate = () => {
    if (!startDate) return getToday();
    const d = new Date(startDate);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  };

  const calculateDuration = () => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const duration = calculateDuration();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-4 relative">
        <div className="flex-1 space-y-2">
          <label className="block text-sm font-medium text-text-primary">Start Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted z-10 pointer-events-none" />
            <Input
              type="date"
              className="pl-10"
              min={getToday()}
              value={startDate}
              onChange={(e) => onChangeStart(e.target.value)}
            />
          </div>
        </div>

        {duration !== null && duration > 0 && (
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-[34px] z-10 w-24 justify-center">
             <span className="bg-bg-tertiary text-text-secondary text-xs rounded-full px-3 py-1 font-medium border border-border-subtle shadow-sm whitespace-nowrap">
                {duration} days
             </span>
          </div>
        )}

        <div className="flex-1 space-y-2">
          <label className="block text-sm font-medium text-text-primary">End Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted z-10 pointer-events-none" />
            <Input
              type="date"
              className="pl-10"
              min={getMinEndDate()}
              value={endDate}
              onChange={(e) => onChangeEnd(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      {/* Mobile duration pill */}
      {duration !== null && duration > 0 && (
        <div className="md:hidden flex justify-center">
           <span className="bg-bg-tertiary text-text-secondary text-xs rounded-full px-3 py-1 font-medium border border-border-subtle">
              {duration} days
           </span>
        </div>
      )}

      {/* AI Smart Date Nudge */}
      <AnimatePresence>
        {showNudge && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-accent-ai/10 border border-accent-ai/20 rounded-lg p-3 flex items-start sm:items-center justify-between gap-3"
          >
            <div className="flex gap-2">
               <Sparkles className="w-4 h-4 text-accent-ai shrink-0 mt-0.5 sm:mt-0" />
               <p className="text-sm text-text-primary font-medium">
                  <span className="text-accent-ai">Best weather in this region:</span> Mar 15–22. Use these dates?
               </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
               <button onClick={onAcceptNudge} className="text-xs font-semibold text-[#1E1B4B] bg-accent-ai px-3 py-1.5 rounded-md hover:bg-accent-ai/90 transition-colors">
                 Apply
               </button>
               <button onClick={onDismissNudge} className="text-text-muted hover:text-text-primary p-1">
                 <X className="w-4 h-4" />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
