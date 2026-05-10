import * as React from "react";
import { AlertTriangle } from "lucide-react";

export function BudgetSidebar() {
  return (
    <div className="bg-bg-secondary rounded-xl p-5 sticky bottom-4 border border-border-subtle shadow-lg">
      <div className="mb-4">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Estimated Total</h3>
        <p className="font-mono text-2xl font-bold text-text-primary">$3,400</p>
        <p className="text-xs text-text-muted mt-1">Per day: $485</p>
      </div>

      <div className="flex w-full h-2 rounded-full overflow-hidden mb-3 gap-0.5 bg-bg-tertiary">
        <div className="bg-blue-500 h-full w-[40%]" title="Transport" />
        <div className="bg-purple-500 h-full w-[30%]" title="Stay" />
        <div className="bg-amber-500 h-full w-[20%]" title="Food" />
        <div className="bg-emerald-500 h-full w-[10%]" title="Activities" />
      </div>
      
      <div className="flex items-center gap-x-3 gap-y-1 text-[10px] text-text-muted flex-wrap mb-4 font-medium uppercase tracking-wide">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" />Transport</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500" />Stay</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" />Food</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" />Activities</span>
      </div>

      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-400 font-medium leading-relaxed">
          Over budget by $200. <button className="underline hover:text-amber-300 transition-colors cursor-pointer">Swap Park Hyatt with Shinjuku Granbell</button> to save $280?
        </p>
      </div>
    </div>
  );
}
