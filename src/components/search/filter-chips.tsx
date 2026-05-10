import * as React from "react";
import { cn } from "@/src/lib/utils";

const mainCats = ["All", "Sightseeing", "Food & Drink", "Adventure", "Nightlife", "Shopping", "Relaxation", "Free"];
const costCats = ["$", "$$", "$$$", "$$$$"];

export function FilterChips() {
  const [activeCat, setActiveCat] = React.useState("All");
  const [activeCost, setActiveCost] = React.useState<string | null>(null);

  return (
    <div className="py-3 bg-bg-primary border-b border-border-subtle space-y-3">
      <div className="w-full overflow-x-auto snap-x flex gap-2 px-4 pb-1 custom-scrollbar">
        {mainCats.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={cn(
              "flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all snap-start border",
              activeCat === cat
                ? "bg-accent-primary/20 text-accent-primary border-accent-primary/30"
                : "bg-bg-tertiary text-text-secondary border-transparent hover:text-text-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="w-full overflow-x-auto snap-x flex gap-2 px-4 pb-1 custom-scrollbar hidden md:flex">
        {costCats.map((cost) => (
          <button
            key={cost}
            onClick={() => setActiveCost(activeCost === cost ? null : cost)}
            className={cn(
              "flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all snap-start border",
              activeCost === cost
                ? "bg-accent-primary/20 text-accent-primary border-accent-primary/30"
                : "bg-bg-tertiary text-text-secondary border-transparent hover:text-text-primary"
            )}
          >
            {cost}
          </button>
        ))}
      </div>
    </div>
  );
}
