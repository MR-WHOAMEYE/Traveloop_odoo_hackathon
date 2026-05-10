import * as React from "react";
import { ArrowLeft, Search, Mic } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface SearchHeaderProps {
  onMapToggle: () => void;
  isMapView: boolean;
}

export function SearchHeader({ onMapToggle, isMapView }: SearchHeaderProps) {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState("");

  return (
    <div className="sticky top-0 z-40 w-full bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle pt-3 pb-3">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-bg-tertiary transition-colors text-text-primary focus:outline-none"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cities, activities, or try 'hiking near Tokyo'"
            className="w-full bg-bg-tertiary border border-border-active rounded-full pl-9 pr-10 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-accent-primary transition-shadow placeholder:text-text-muted"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-accent-ai transition-colors p-1 group">
            <Mic className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
        </div>

        <button 
          onClick={onMapToggle}
          className="px-3 md:px-4 py-2 rounded-full bg-bg-secondary border border-border-active text-sm font-medium text-text-primary hover:bg-bg-tertiary transition-colors"
        >
          <span className="hidden md:inline">{isMapView ? "List View" : "Map View"}</span>
          <span className="md:hidden">{isMapView ? "List" : "Map"}</span>
        </button>
      </div>
    </div>
  );
}
