import * as React from "react";
import { Sparkles, Plus } from "lucide-react";
import { SearchResult } from "./result-card";

interface FeaturedResultProps {
  result: SearchResult;
  onAdd: (result: SearchResult) => void;
}

export function FeaturedResult({ result, onAdd }: FeaturedResultProps) {
  return (
    <div className="relative w-full h-[180px] rounded-2xl overflow-hidden group cursor-pointer border border-accent-ai/20">
      <img src={result.image} alt={result.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      
      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-ai/20 backdrop-blur-md border border-accent-ai/30 text-accent-ai text-xs font-semibold">
        <Sparkles className="w-3.5 h-3.5" />
        AI Recommended
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="text-xs text-text-muted mb-1 drop-shadow-md font-medium">Because you liked Mount Fuji...</p>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white drop-shadow-md leading-tight">{result.name}</h3>
            <p className="text-xs text-text-secondary mt-1 max-w-[200px] line-clamp-1">{result.description}</p>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); onAdd(result); }}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-accent-primary text-[#1E1B4B] rounded-full text-sm font-semibold hover:bg-accent-primary/90 transition-colors shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
