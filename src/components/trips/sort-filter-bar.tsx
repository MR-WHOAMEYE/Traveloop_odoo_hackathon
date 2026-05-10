import * as React from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export function SortFilterBar() {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-2">
        <span className="text-xs text-text-muted">Sort by:</span>
        <select className="bg-transparent text-sm text-text-primary font-medium outline-none cursor-pointer">
          <option>Date Created</option>
          <option>Start Date</option>
          <option>Budget</option>
          <option>Name</option>
        </select>
      </div>

      <Button variant="ghost" size="sm" className="text-text-secondary hover:text-text-primary gap-2 h-8 px-2">
        <Filter className="w-4 h-4" />
        <span className="hidden sm:inline">Filter</span>
      </Button>
    </div>
  );
}
