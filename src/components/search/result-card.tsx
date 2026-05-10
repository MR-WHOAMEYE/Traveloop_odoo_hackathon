import * as React from "react";
import { Star, Clock, PlusCircle } from "lucide-react";
import { motion } from "framer-motion";

export interface SearchResult {
  id: string;
  name: string;
  image: string;
  category: string;
  rating: number;
  duration: string;
  cost: number;
  description: string;
  featured?: boolean;
}

interface ResultCardProps {
  result: SearchResult;
  onAdd: (result: SearchResult) => void;
}

export function ResultCard({ result, onAdd }: ResultCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className="flex h-[100px] bg-bg-secondary rounded-xl overflow-hidden border border-border-subtle group hover:shadow-lg transition-all"
    >
      <div className="w-[30%] shrink-0 h-full relative">
        <img src={result.image} alt={result.name} className="w-full h-full object-cover" />
      </div>
      
      <div className="w-[70%] p-3 flex flex-col justify-between relative">
        <div className="pr-8">
          <h3 className="text-sm font-semibold text-text-primary line-clamp-1">{result.name}</h3>
          
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-text-muted mt-0.5">
            <span className="text-[10px] uppercase font-bold tracking-wide text-text-secondary">{result.category}</span>
            <span className="flex items-center text-amber-400 font-medium"><Star className="w-3 h-3 fill-current mr-0.5" />{result.rating}</span>
            <span className="flex items-center"><Clock className="w-3 h-3 mr-0.5" />{result.duration}</span>
          </div>
          
          <p className="text-xs text-text-muted mt-1 line-clamp-1">{result.description}</p>
        </div>
        
        <div className="absolute right-3 bottom-3 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-sm font-medium text-accent-primary">${result.cost}</span>
        </div>

        <button 
          onClick={() => onAdd(result)}
          className="absolute right-2 top-2 p-1.5 text-text-muted hover:text-white hover:bg-accent-primary rounded-full transition-colors bg-bg-tertiary"
        >
          <PlusCircle className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
