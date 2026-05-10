import * as React from "react";

interface ViewToggleProps {
  view: "timeline" | "map" | "compact";
  setView: (view: "timeline" | "map" | "compact") => void;
}

export function ViewToggle({ view, setView }: ViewToggleProps) {
  return (
    <div className="flex justify-center p-4 bg-bg-primary border-b border-border-subtle">
      <div className="flex items-center p-1 bg-bg-secondary rounded-full border border-border-subtle">
        <button
          onClick={() => setView("timeline")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
            view === "timeline" ? "bg-accent-primary text-[#0F0F0F] shadow-sm" : "text-text-secondary hover:text-text-primary"
          }`}
        >
          Timeline
        </button>
        <button
          onClick={() => setView("map")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
            view === "map" ? "bg-accent-primary text-[#0F0F0F] shadow-sm" : "text-text-secondary hover:text-text-primary"
          }`}
        >
          Map
        </button>
        <button
          onClick={() => setView("compact")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
            view === "compact" ? "bg-accent-primary text-[#0F0F0F] shadow-sm" : "text-text-secondary hover:text-text-primary"
          }`}
        >
          Compact
        </button>
      </div>
    </div>
  );
}
