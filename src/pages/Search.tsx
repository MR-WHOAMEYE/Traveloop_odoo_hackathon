import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchHeader } from "@/src/components/search/search-header";
import { FilterChips } from "@/src/components/search/filter-chips";
import { ResultCard, SearchResult } from "@/src/components/search/result-card";
import { FeaturedResult } from "@/src/components/search/featured-result";
import { AiSearchTip } from "@/src/components/search/ai-search-tip";
import { Modal } from "@/src/components/ui/modal";
import { Button } from "@/src/components/ui/button";

const mockResults: SearchResult[] = [
  {
    id: "1",
    name: "Golden Gai Bar Crawl",
    image: "https://images.unsplash.com/photo-1542931287-023b922fa89b?q=80&w=400&fit=crop",
    category: "Nightlife",
    rating: 4.8,
    duration: "3 hrs",
    cost: 45,
    description: "Explore 200+ tiny bars in Shinjuku's atmosphere...",
  },
  {
    id: "2",
    name: "Tsukiji Outer Market Tour",
    image: "https://images.unsplash.com/photo-1543329976-f87db2eebf09?q=80&w=400&fit=crop",
    category: "Food",
    rating: 4.9,
    duration: "2 hrs",
    cost: 25,
    description: "Taste fresh sushi, tamagoyaki and street food.",
  },
  {
    id: "3",
    name: "Senso-ji Temple & Asakusa",
    image: "https://images.unsplash.com/photo-1533050487297-09b450131914?q=80&w=400&fit=crop",
    category: "Sightseeing",
    rating: 4.7,
    duration: "2 hrs",
    cost: 0,
    description: "Visit Tokyo's oldest temple and traditional shops.",
    featured: true
  },
  {
    id: "4",
    name: "teamLab Planets Tokyo",
    image: "https://images.unsplash.com/photo-1545648785-5eb1192e2190?q=80&w=400&fit=crop",
    category: "Sightseeing",
    rating: 4.8,
    duration: "3 hrs",
    cost: 32,
    description: "Immersive digital art museum where you walk through water.",
  }
];

export function Search() {
  const [isMapView, setIsMapView] = React.useState(false);
  const [addModalOpen, setAddModalOpen] = React.useState(false);
  const [selectedResult, setSelectedResult] = React.useState<SearchResult | null>(null);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAdd = (result: SearchResult) => {
    setSelectedResult(result);
    setAddModalOpen(true);
  };

  const featured = mockResults.find(r => r.featured);
  const regularResults = mockResults.filter(r => !r.featured);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <SearchHeader isMapView={isMapView} onMapToggle={() => setIsMapView(!isMapView)} />
      
      {!isMapView && (
         <div className="w-full">
            <FilterChips />
         </div>
      )}

      <main className="flex-1 relative flex">
        {/* List View */}
        <div className={`w-full lg:w-1/2 p-4 md:p-6 overflow-y-auto ${isMapView ? 'hidden lg:block' : 'block'}`}>
          <AiSearchTip />
          
          {featured && (
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-text-primary mb-3">Top Match</h2>
              <FeaturedResult result={featured} onAdd={handleAdd} />
            </div>
          )}

          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-text-primary">Popular Activities</h2>
            <span className="text-xs text-text-muted">124 results</span>
          </div>
          
          <div className="space-y-3">
            {regularResults.map((result, i) => (
               <ResultCard key={result.id} result={result} onAdd={handleAdd} />
            ))}
          </div>
        </div>

        {/* Map View */}
        <div className={`w-full lg:w-1/2 bg-bg-secondary border-l border-border-subtle relative ${!isMapView ? 'hidden lg:block' : 'block absolute inset-0 z-30 lg:relative lg:inset-auto'}`}>
           {/* Placeholder for actual map */}
           <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-text-muted">
             <div className="space-y-4">
                <span className="text-4xl">🗺️</span>
                <p>Interactive Map View</p>
                <p className="text-xs max-w-xs mx-auto">This area uses the MapLibreGL Map component, rendering markers for each search result.</p>
             </div>
           </div>
        </div>
      </main>

      {/* Add to Trip Popover / Drawer */}
      <Modal open={addModalOpen} onOpenChange={setAddModalOpen} title="Add to Trip">
        {selectedResult && (
          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-3 p-3 bg-bg-tertiary rounded-xl border border-border-subtle">
              <img src={selectedResult.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                 <p className="text-sm font-medium">{selectedResult.name}</p>
                 <p className="text-xs text-text-muted">${selectedResult.cost}</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-text-secondary">Select Trip</label>
              <select className="w-full bg-bg-secondary border border-border-active rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:ring-2 focus:ring-accent-primary">
                <option>Tokyo Sakura Plan</option>
                <option>Euro Backpacking</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-text-secondary">Select Day</label>
              <select className="w-full bg-bg-secondary border border-border-active rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:ring-2 focus:ring-accent-primary">
                <option>Day 1 — Mon, Mar 15</option>
                <option>Day 2 — Tue, Mar 16</option>
              </select>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setAddModalOpen(false)}>Cancel</Button>
              <Button onClick={() => setAddModalOpen(false)} className="bg-accent-primary text-[#1E1B4B]">Add to Itinerary</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
