import * as React from "react";
import { PenLine, Sparkles, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Button } from "@/src/components/ui/button";

import { DestinationPicker, CityData } from "./destination-picker";
import { DateRangePicker } from "./date-range-picker";
import { ImageUploader } from "./image-uploader";
import { AiBudgetEstimate } from "./ai-budget-estimate";
import { Suggestion, AiSuggestionGrid } from "./ai-suggestion-grid";

export function TripForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorName, setErrorName] = React.useState(false);

  // Form State
  const [name, setName] = React.useState("");
  const [destination, setDestination] = React.useState<CityData | null>(null);
  const [startDate, setStartDate] = React.useState("");
  const [endDate, setEndDate] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [coverImage, setCoverImage] = React.useState<string | null>(null);

  // AI Nudge State
  const [showNudge, setShowNudge] = React.useState(false);

  React.useEffect(() => {
    // Show AI nudge if destination is selected but no dates
    if (destination && !startDate && !endDate) {
      setShowNudge(true);
    } else {
      setShowNudge(false);
    }
  }, [destination, startDate, endDate]);

  const handleApplyNudge = () => {
    const d = new Date();
    d.setMonth(2); // March
    d.setDate(15);
    setStartDate(d.toISOString().split("T")[0]);
    d.setDate(22);
    setEndDate(d.toISOString().split("T")[0]);
    setShowNudge(false);
  };

  const handleApplySuggestion = (s: Suggestion) => {
    setName(s.name);
    setDestination(s.destination);
    setCoverImage(s.image);
    handleApplyNudge(); // Set some default dates
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnhanceDescription = () => {
    if (!description && !destination) return;
    setDescription((prev) => 
      prev ? prev + " With a focus on local culture, hidden gems, and unforgettable experiences..." 
           : `An unforgettable journey to ${destination?.name || 'an amazing destination'} to experience hiking, museums, and food tours.`
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !destination) {
      setErrorName(!name.trim());
      // A shake animation could be triggered here via state
      return;
    }
    setErrorName(false);
    setIsSubmitting(true);
    
    // Mock API Call
    await new Promise(r => setTimeout(r, 1500));
    navigate("/dashboard"); // Later navigates to Iterinary builder
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="bg-bg-secondary rounded-2xl p-4 md:p-6 shadow-sm border border-border-subtle relative">
        <div className="space-y-6">
          
          {/* Trip Name */}
          <div className="space-y-2 relative">
            <label className="block text-sm font-medium text-text-primary">
              Trip Name <span className="text-accent-danger">*</span>
            </label>
            <div className="relative">
              <PenLine className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <Input
                placeholder="e.g., Summer in Japan"
                className={`pl-10 ${errorName ? 'border-accent-danger focus-visible:ring-accent-danger' : ''}`}
                value={name}
                onChange={(e) => {
                  setName(e.target.value.substring(0, 60));
                  if (errorName) setErrorName(false);
                }}
              />
            </div>
            <div className="flex justify-between mt-1 text-xs">
              {errorName ? (
                <span className="text-accent-danger">Please give your trip a name</span>
              ) : <span/>}
              <span className="text-text-muted">{name.length}/60</span>
            </div>
          </div>

          {/* Destination */}
          <DestinationPicker value={destination} onChange={setDestination} />

          {/* Date Range */}
          <DateRangePicker 
            startDate={startDate} 
            endDate={endDate} 
            onChangeStart={setStartDate} 
            onChangeEnd={setEndDate} 
            showNudge={showNudge}
            onAcceptNudge={handleApplyNudge}
            onDismissNudge={() => setShowNudge(false)}
          />

          {/* Description */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">Description</label>
            <Textarea
              placeholder="What do you want to experience? Hiking, museums, food tours..."
              value={description}
              onChange={(e) => setDescription(e.target.value.substring(0, 280))}
            />
            <div className="flex justify-between items-center mt-1">
              <button 
                type="button" 
                onClick={handleEnhanceDescription}
                className="flex items-center gap-1.5 text-xs font-medium text-accent-ai hover:text-accent-ai/80 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                ✨ Enhance with AI
              </button>
              <span className="text-xs text-text-muted">{description.length}/280</span>
            </div>
          </div>

          {/* Cover Photo */}
          <ImageUploader image={coverImage} onChange={setCoverImage} />

          {/* AI Budget */}
          <AiBudgetEstimate destination={destination} startDate={startDate} endDate={endDate} />

        </div>

        {/* Desktop Footer (hidden on mobile, we'll put sticky later if needed, but for now desktop) */}
        <div className="hidden md:flex justify-end gap-3 mt-8 pt-6 border-t border-border-subtle">
           <Button variant="ghost" type="button" className="text-text-muted hover:text-text-primary">
             Save as Draft
           </Button>
           <Button type="submit" disabled={isSubmitting} className="bg-accent-primary text-[#1E1B4B] hover:bg-accent-primary/90 rounded-xl px-8 h-12 text-sm font-semibold">
              {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4/animate-spin" /> Creating trip...</> : 'Save & Build Itinerary'}
           </Button>
        </div>
      </form>

      {/* Mobile Sticky Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-bg-secondary/90 backdrop-blur-xl border-t border-border-subtle p-4 pb-safe flex flex-col gap-3">
         <div className="flex justify-center">
            <button type="button" className="text-text-secondary hover:text-text-primary text-sm font-medium">Save as Draft</button>
         </div>
         <Button 
            onClick={handleSubmit} 
            disabled={isSubmitting} 
            className="w-full bg-accent-primary text-[#1E1B4B] hover:bg-accent-primary/90 h-12 rounded-xl text-base font-semibold"
         >
            {isSubmitting ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Creating...</> : 'Save & Build Itinerary'}
         </Button>
      </div>
      
      {/* AI Grid (outside the card) */}
      <AiSuggestionGrid onSelect={handleApplySuggestion} />
    </>
  );
}
