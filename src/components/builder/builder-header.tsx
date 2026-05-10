import * as React from "react";
import { ChevronLeft, Share2, PanelLeftClose, PanelRightClose } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";

interface BuilderHeaderProps {
  tripName: string;
  onTripNameChange: (name: string) => void;
  viewMode: "list" | "map" | "timeline";
  setViewMode: (mode: "list" | "map" | "timeline") => void;
}

export function BuilderHeader({ tripName, onTripNameChange, viewMode, setViewMode }: BuilderHeaderProps) {
  const navigate = useNavigate();
  const [editing, setEditing] = React.useState(false);

  return (
    <div className="sticky top-0 z-40 h-14 w-full bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle flex items-center justify-between px-3 md:px-4">
      <div className="flex items-center gap-3 w-1/3">
        <button 
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-full hover:bg-bg-tertiary transition-colors text-text-muted hover:text-text-primary"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        {editing ? (
          <input 
            autoFocus
            type="text"
            className="bg-bg-tertiary text-sm font-semibold text-text-primary px-2 py-1 rounded border border-border-active outline-none focus:ring-1 focus:ring-accent-primary max-w-[200px]"
            value={tripName}
            onChange={(e) => onTripNameChange(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
          />
        ) : (
          <h1 
            onDoubleClick={() => setEditing(true)}
            className="text-sm font-semibold text-text-primary cursor-text hover:bg-bg-tertiary px-2 py-1 rounded transition-colors truncate max-w-[200px]"
          >
            {tripName}
          </h1>
        )}
      </div>

      <div className="hidden md:flex items-center justify-center p-1 bg-bg-tertiary rounded-lg w-auto">
        <button 
          onClick={() => setViewMode("list")}
          className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === "list" ? "bg-bg-primary text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
        >
          List
        </button>
        <button 
          onClick={() => setViewMode("map")}
          className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${viewMode === "map" ? "bg-bg-primary text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
        >
          Map
        </button>
      </div>

      <div className="flex items-center justify-end gap-2 w-1/3">
        <div className="hidden lg:flex items-center text-xs text-text-muted mr-2">
          Saved just now
        </div>
        <Button variant="ghost" size="sm" className="hidden sm:flex text-text-secondary hover:text-text-primary p-2">
          <Share2 className="w-4 h-4" />
        </Button>
        <Button size="sm" className="bg-accent-primary text-[#1E1B4B] hover:bg-accent-primary/90 h-8 text-xs font-semibold px-4">
          Preview
        </Button>
      </div>
    </div>
  );
}
