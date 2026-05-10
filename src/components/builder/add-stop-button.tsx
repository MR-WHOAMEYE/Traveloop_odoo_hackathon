import * as React from "react";
import { Plus } from "lucide-react";

export function AddStopButton() {
  return (
    <button className="w-full h-20 rounded-xl border-2 border-dashed border-border-subtle flex items-center justify-center gap-2 text-text-muted transition-all hover:border-accent-primary hover:bg-accent-primary/5 hover:text-accent-primary group">
      <Plus className="w-6 h-6 transition-transform group-hover:scale-110" />
      <span className="font-medium text-sm">Add New Stop</span>
    </button>
  );
}
