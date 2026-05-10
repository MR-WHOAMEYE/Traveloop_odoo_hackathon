import * as React from "react";
import { Sparkles, Camera, UtensilsCrossed } from "lucide-react";

export function AiSuggestions() {
  const suggestions = [
    { title: "TeamLab Planets", cost: 32, cat: "sightseeing", icon: Camera },
    { title: "Ichiran Ramen", cost: 12, cat: "food", icon: UtensilsCrossed },
    { title: "Shibuya Crossing", cost: 0, cat: "sightseeing", icon: Camera },
  ];

  return (
    <div className="mt-6 pt-4 border-t border-border-subtle">
      <div className="flex items-center gap-1.5 mb-3 px-2">
        <Sparkles className="w-3.5 h-3.5 text-accent-ai" />
        <span className="text-[13px] font-semibold text-accent-ai">Suggested Activities</span>
      </div>
      
      <div className="w-full overflow-x-auto snap-x flex gap-2 pb-2 custom-scrollbar px-2">
        {suggestions.map((s, i) => (
          <button key={i} className="flex-shrink-0 flex items-center gap-2 bg-accent-ai/10 border border-accent-ai/20 rounded-full px-3 py-1.5 snap-start hover:bg-accent-ai/20 transition-colors">
            <s.icon className="w-3 h-3 text-accent-ai" />
            <span className="text-xs text-text-primary whitespace-nowrap">{s.title}</span>
            {s.cost > 0 ? (
              <span className="text-[10px] font-mono text-accent-ai ml-1">${s.cost}</span>
            ) : (
              <span className="text-[10px] font-mono text-accent-ai ml-1 uppercase">Free</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
