import { PlusCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export interface Suggestion {
  id: number;
  name: string;
  destination: { name: string; country: string; lat: number; lng: number };
  days: number;
  budget: number;
  category: string;
  image: string;
}

const MOCK_SUGGESTIONS: Suggestion[] = [
  {
    id: 1,
    name: "Tokyo Adventure",
    destination: { name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503 },
    days: 7,
    budget: 1800,
    category: "Trending",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800&fit=crop"
  },
  {
    id: 2,
    name: "Paris Romance",
    destination: { name: "Paris", country: "France", lat: 48.8566, lng: 2.3522 },
    days: 5,
    budget: 2200,
    category: "Couples",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&fit=crop"
  },
  {
    id: 3,
    name: "Bali Retreat",
    destination: { name: "Bali", country: "Indonesia", lat: -8.4095, lng: 115.1889 },
    days: 10,
    budget: 1200,
    category: "Wellness",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=800&fit=crop"
  },
  {
    id: 4,
    name: "Roman History",
    destination: { name: "Rome", country: "Italy", lat: 41.9028, lng: 12.4964 },
    days: 6,
    budget: 1600,
    category: "Culture",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&fit=crop"
  },
  {
    id: 5,
    name: "NY City Break",
    destination: { name: "New York", country: "USA", lat: 40.7128, lng: -74.0060 },
    days: 4,
    budget: 1900,
    category: "Urban",
    image: "https://images.unsplash.com/photo-1496442226666-8d4e0e62ce40?q=80&w=800&fit=crop"
  },
  {
    id: 6,
    name: "Kyoto Temples",
    destination: { name: "Kyoto", country: "Japan", lat: 35.0116, lng: 135.7681 },
    days: 5,
    budget: 1400,
    category: "Photography",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&fit=crop"
  }
];

export function AiSuggestionGrid({
  onSelect
}: {
  onSelect?: (s: Suggestion) => void;
}) {
  return (
    <div className="mt-12 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
          Suggested for you
        </h2>
        <div className="flex items-center gap-1.5 bg-accent-ai/10 text-accent-ai rounded-full px-2.5 py-1 text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          AI Powered
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_SUGGESTIONS.map((suggestion) => (
          <motion.div
            key={suggestion.id}
            whileHover={{ scale: 1.02 }}
            className="group relative w-full h-[200px] rounded-2xl overflow-hidden cursor-pointer"
            onClick={() => onSelect?.(suggestion)}
          >
            {/* Background Image */}
            <img 
              src={suggestion.image} 
              alt={suggestion.name}
              className="absolute inset-0 w-full h-full object-cover brightness-[0.6] group-hover:brightness-[0.7] transition-all duration-300 group-hover:scale-105"
            />
            
            {/* Glow / gradient overlay */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-accent-ai-glow transition-opacity duration-300" />

            {/* Content */}
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="self-start bg-black/40 backdrop-blur-md rounded-md px-2 py-0.5 pointer-events-none text-[11px] font-medium text-white/90">
                {suggestion.category}
              </div>
              
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-white font-semibold text-base">{suggestion.destination.name}</h3>
                  <p className="text-white/70 text-xs mt-0.5">{suggestion.days} days • ${suggestion.budget.toLocaleString()} est.</p>
                </div>
                
                <motion.button
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  whileHover={{ scale: 1.1 }}
                  className="w-8 h-8 rounded-full bg-accent-ai text-[#1E1B4B] flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200"
                >
                  <PlusCircle className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
