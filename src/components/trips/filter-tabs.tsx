import * as React from "react";
import { cn } from "@/src/lib/utils";

const tabs = ["Ongoing", "Upcoming", "Completed", "Drafts"];

interface FilterTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  counts: Record<string, number>;
}

export function FilterTabs({ activeTab, setActiveTab, counts }: FilterTabsProps) {
  return (
    <div className="w-full overflow-x-auto snap-x flex gap-2 pb-2 custom-scrollbar">
      {tabs.map((tab) => {
        const lowerTab = tab.toLowerCase();
        const isActive = activeTab === lowerTab;
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(lowerTab)}
            className={cn(
              "flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all snap-start",
              isActive 
                ? "bg-bg-tertiary text-text-primary" 
                : "text-text-muted hover:text-text-secondary"
            )}
          >
            {tab}
            {counts[lowerTab] > 0 && (
              <span className="ml-1.5 opacity-60">• {counts[lowerTab]}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
