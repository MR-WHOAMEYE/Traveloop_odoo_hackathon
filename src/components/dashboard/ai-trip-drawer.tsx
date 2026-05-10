import * as React from "react";
import { X, MapPin, Sparkles, PlaneTakeoff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";

interface AiTripDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AiTripDrawer({ isOpen, onClose }: AiTripDrawerProps) {
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [showResult, setShowResult] = React.useState(false);

  // Form states
  const [destination, setDestination] = React.useState("");
  const [duration, setDuration] = React.useState(7);
  const [vibes, setVibes] = React.useState<string[]>([]);
  const [budget, setBudget] = React.useState("Moderate");
  const [travelers, setTravelers] = React.useState(2);

  const vibeOptions = ["Adventure", "Relaxation", "Culture", "Food", "Nightlife", "Nature"];

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
      setShowResult(true);
    }, 3000);
  };

  const toggleVibe = (v: string) => {
    setVibes(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%", y: 0 }}
            animate={{ x: 0, y: 0 }}
            exit={{ x: "100%", y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 top-0 right-0 w-full md:w-[480px] bg-bg-secondary border-l border-border-subtle z-[101] shadow-2xl overflow-y-auto flex flex-col"
          >
            {/* Mobile handle */}
            <div className="w-full flex justify-center py-3 md:hidden">
              <div className="w-12 h-1.5 bg-border-active rounded-full" />
            </div>

            <div className="flex items-center justify-between p-6 border-b border-border-subtle">
              <h2 className="text-xl font-semibold text-text-primary capitalize">
                {showResult ? "Your AI Itinerary" : "Create Your Dream Trip"}
              </h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-bg-tertiary text-text-secondary transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 relative">
              <AnimatePresence mode="wait">
                {!showResult ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-6"
                  >
                    {/* Destination */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">Destination (or Region)</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                        <Input 
                          placeholder="e.g. Japan, Paris, Amalfi..." 
                          className="pl-10" 
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm font-medium">
                        <label className="text-text-secondary">Duration</label>
                        <span className="text-accent-primary">{duration} Days</span>
                      </div>
                      <input 
                        type="range" 
                        min="3" max="21" 
                        value={duration} 
                        onChange={(e) => setDuration(parseInt(e.target.value))}
                        className="w-full accent-accent-primary"
                      />
                    </div>

                    {/* Vibe */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">Trip Vibe</label>
                      <div className="flex flex-wrap gap-2">
                        {vibeOptions.map(v => (
                          <button
                            key={v}
                            onClick={() => toggleVibe(v)}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                              vibes.includes(v) 
                                ? "bg-accent-ai/20 text-accent-ai border-accent-ai/30" 
                                : "bg-bg-tertiary text-text-primary border-transparent hover:border-border-active"
                            }`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">Budget Level</label>
                      <div className="flex p-1 bg-bg-tertiary rounded-lg">
                        {["Backpacker", "Moderate", "Luxury"].map(b => (
                          <button
                            key={b}
                            onClick={() => setBudget(b)}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                              budget === b ? "bg-bg-secondary text-text-primary shadow-sm" : "text-text-muted hover:text-text-secondary"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Travelers */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">Travelers</label>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          className="w-10 h-10 rounded-lg bg-bg-tertiary border border-border-subtle flex items-center justify-center text-text-primary hover:bg-bg-secondary"
                        >-</button>
                        <span className="text-lg font-medium w-6 text-center text-text-primary">{travelers}</span>
                        <button 
                          onClick={() => setTravelers(Math.min(10, travelers + 1))}
                          className="w-10 h-10 rounded-lg bg-bg-tertiary border border-border-subtle flex items-center justify-center text-text-primary hover:bg-bg-secondary"
                        >+</button>
                      </div>
                    </div>

                    <div className="pt-4 mt-auto">
                      <Button 
                        className="w-full h-14 bg-accent-ai hover:bg-accent-ai/90 text-[#1E1B4B] text-lg font-semibold rounded-xl shadow-[0_0_20px_rgba(167,139,250,0.15)] group"
                        onClick={handleGenerate}
                        disabled={isGenerating || !destination}
                      >
                        {isGenerating ? (
                          <div className="flex items-center gap-3">
                            <PlaneTakeoff className="w-5 h-5 animate-pulse" />
                            Crafting your itinerary...
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            Generate Itinerary
                          </div>
                        )}
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col h-full gap-6"
                  >
                    <div className="bg-[#1E1B4B]/30 border border-accent-ai/20 rounded-2xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Sparkles className="w-16 h-16 text-accent-ai" />
                      </div>
                      <h3 className="text-2xl font-bold text-text-primary mb-2">The Ultimate {destination || "Trip"} Experience</h3>
                      <div className="flex items-center gap-4 text-sm text-text-secondary mb-6 font-medium">
                        <span>{duration} Days</span>
                        <span className="w-1 h-1 rounded-full bg-border-active"></span>
                        <span>{travelers} Travelers</span>
                        <span className="w-1 h-1 rounded-full bg-border-active"></span>
                        <span>Est. $2,400</span>
                      </div>

                      <div className="space-y-4">
                        {[1, 2, 3].map(day => (
                          <div key={day} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className="w-2 h-2 rounded-full bg-accent-ai mt-1.5" />
                              <div className="w-px h-full bg-border-active/50 my-1 min-h-[32px]" />
                            </div>
                            <div className="pb-4">
                              <p className="text-sm font-semibold text-text-primary mb-1">Day {day} • Arrival & Exploration</p>
                              <p className="text-xs text-text-secondary">Check in to hotel, evening food tour in downtown area.</p>
                            </div>
                          </div>
                        ))}
                        <div className="flex gap-4">
                           <div className="w-2 h-2 rounded-full bg-accent-ai mt-1.5 relative left-[2px]" />
                           <p className="text-sm font-medium text-text-secondary italic">...and {duration - 3} more days fully planned.</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-auto">
                      <Button className="flex-1 h-12 bg-accent-ai text-[#1E1B4B] rounded-xl hover:bg-accent-ai/90 font-semibold shadow-lg">Save & Edit</Button>
                      <Button variant="outline" className="flex-1 h-12 rounded-xl border-border-subtle hover:bg-border-subtle" onClick={() => setShowResult(false)}>Regenerate</Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
