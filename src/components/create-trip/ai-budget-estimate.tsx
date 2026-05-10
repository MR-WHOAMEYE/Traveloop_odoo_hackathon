import * as React from "react";
import { Sparkles } from "lucide-react";
import { CityData } from "./destination-picker";

interface AiBudgetEstimateProps {
  destination: CityData | null;
  startDate: string;
  endDate: string;
}

export function AiBudgetEstimate({ destination, startDate, endDate }: AiBudgetEstimateProps) {
  const getDays = () => {
    if (!startDate || !endDate) return 0;
    const s = new Date(startDate);
    const e = new Date(endDate);
    return Math.max(1, Math.ceil(Math.abs(e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)));
  };

  const days = getDays();

  // Mock estimate logic
  const baseCost = destination?.name.length ? destination.name.length * 30 : 150;
  const estimateMin = baseCost * days;
  const estimateMax = Math.round(estimateMin * 1.5);

  if (!destination || days <= 0) {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-text-primary">Estimated Budget</label>
        <div className="bg-bg-tertiary rounded-lg p-4 text-sm text-text-muted flex items-center h-24">
          Select a destination and dates to see AI estimate.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-primary">Estimated Budget</label>
      <div className="bg-bg-tertiary border border-border-subtle rounded-lg p-4 relative overflow-hidden">
        <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-80">
           <Sparkles className="w-3.5 h-3.5 text-accent-ai" />
           <span className="text-xs text-accent-ai font-semibold uppercase tracking-wider">AI Estimate</span>
        </div>
        
        <p className="text-xs text-text-muted mb-1 font-medium">Based on {destination.name} for {days} days</p>
        <p className="text-xl sm:text-2xl font-bold font-mono text-text-primary mb-4">
          ${estimateMin.toLocaleString()} – ${estimateMax.toLocaleString()}
        </p>

        {/* Breakdown Bar */}
        <div className="w-full h-2 rounded-full overflow-hidden flex gap-0.5">
          <div className="h-full bg-blue-500" style={{ width: '40%' }} title="Stay: 40%" />
          <div className="h-full bg-green-500" style={{ width: '30%' }} title="Transport: 30%" />
          <div className="h-full bg-yellow-500" style={{ width: '20%' }} title="Food: 20%" />
          <div className="h-full bg-purple-500" style={{ width: '10%' }} title="Activities: 10%" />
        </div>
        
        <div className="flex justify-between items-center text-[10px] text-text-muted mt-2 px-1 font-medium select-none">
           <span>Stay</span>
           <span>Flights</span>
           <span>Food</span>
           <span>Fun</span>
        </div>
      </div>
    </div>
  );
}
