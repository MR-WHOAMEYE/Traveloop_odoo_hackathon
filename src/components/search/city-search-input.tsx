import React, { useState, useRef, useEffect } from "react";
import { useCitySearch } from "@/src/hooks/use-city-search";
import { MapPin, Search, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface CitySearchInputProps {
  onSelect: (city: {
    name: string;
    country: string;
    lat: number;
    lng: number;
    wikiDataId: string;
  }) => void;
  placeholder?: string;
  className?: string;
}

export function CitySearchInput({
  onSelect,
  placeholder = "Search for a city...",
  className,
}: CitySearchInputProps) {
  const { query, setQuery, results, loading, error } = useCitySearch();
  const [open, setOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = (city: any) => {
    onSelect({
      name: city.city,
      country: city.country,
      lat: city.latitude,
      lng: city.longitude,
      wikiDataId: city.wikiDataId,
    });
    setSelectedLabel(`${city.city}, ${city.country}`);
    setQuery(city.city); // sync input
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {/* Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className={cn(
            "w-full h-12 pl-10 pr-10 rounded-xl",
            "bg-bg-tertiary text-text-primary placeholder:text-text-muted",
            "border border-transparent focus:border-border-active",
            "outline-none transition-colors text-sm"
          )}
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted animate-spin" />
        )}
        {selectedLabel && !loading && (
          <button
            onClick={() => {
              setSelectedLabel("");
              setQuery("");
              onSelect({ name: "", country: "", lat: 0, lng: 0, wikiDataId: "" });
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
          >
            ×
          </button>
        )}
      </div>

      {/* Error banner */}
      {error && (
        <div className="mt-2 flex items-center gap-2 text-xs text-amber-500 bg-amber-500/10 rounded-lg px-3 py-2">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </div>
      )}

      {/* Dropdown */}
      {open && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-bg-secondary border border-border-subtle rounded-xl shadow-xl overflow-hidden z-50">
          {results.map((city) => (
            <button
              key={city.wikiDataId}
              onClick={() => handleSelect(city)}
              className="w-full flex items-start gap-3 px-4 py-3 hover:bg-bg-tertiary transition-colors text-left border-b border-border-subtle/50 last:border-0"
            >
              <MapPin className="w-4 h-4 text-accent-primary mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">
                  {city.city}
                </p>
                <p className="text-xs text-text-muted truncate">
                  {city.region}{city.region ? ", " : ""}{city.country}
                </p>
                <p className="text-[10px] text-text-muted mt-0.5">
                  Pop: {(city.population / 1000000).toFixed(1)}M • Lat: {city.latitude.toFixed(2)}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Empty state */}
      {open && query.length >= 2 && !loading && results.length === 0 && !error && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-bg-secondary border border-border-subtle rounded-xl shadow-xl p-4 text-center z-50">
          <p className="text-sm text-text-muted">No cities found</p>
        </div>
      )}
    </div>
  );
}
