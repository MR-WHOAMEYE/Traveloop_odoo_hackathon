import * as React from "react";
import { useState } from "react";
import { TripCard } from "./trip-card";
import { mockTrips } from "@/src/data/mock-trips";
import { useNavigate } from "react-router-dom";
import { Plus, Briefcase } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export function TripCarousel() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'previous' | 'draft'>('upcoming');
  const navigate = useNavigate();

  const filteredTrips = mockTrips.filter(trip => trip.status === activeTab);

  return (
    <section className="mb-12 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
        <h2 className="text-xs font-medium text-text-muted uppercase tracking-widest">Your Adventures</h2>
        
        <div className="flex bg-bg-secondary p-1 rounded-lg w-fit">
          <button 
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${activeTab === 'upcoming' ? 'bg-bg-tertiary text-text-primary' : 'text-text-muted hover:text-text-secondary'}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${activeTab === 'previous' ? 'bg-bg-tertiary text-text-primary' : 'text-text-muted hover:text-text-secondary'}`}
            onClick={() => setActiveTab('previous')}
          >
            Previous
          </button>
          <button 
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${activeTab === 'draft' ? 'bg-bg-tertiary text-text-primary' : 'text-text-muted hover:text-text-secondary'}`}
            onClick={() => setActiveTab('draft')}
          >
            Drafts
          </button>
        </div>
      </div>

      {filteredTrips.length > 0 ? (
        <div className="w-full overflow-x-auto snap-x flex gap-5 pb-4 px-1 custom-scrollbar">
          {filteredTrips.map(trip => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      ) : (
        <div className="w-full flex flex-col items-center justify-center p-12 py-16 bg-bg-secondary rounded-2xl border border-border-subtle border-dashed">
          <div className="w-16 h-16 rounded-full bg-bg-tertiary flex items-center justify-center mb-4">
            <Briefcase className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No trips yet</h3>
          <p className="text-sm text-text-secondary mb-6 text-center max-w-sm">
            You don't have any {activeTab} trips. Start planning your next adventure!
          </p>
          <Button onClick={() => navigate('/trips/new')}>Plan Your First Trip</Button>
        </div>
      )}

      {filteredTrips.length > 0 && (
        <div className="flex justify-end mt-4">
          <Button 
            className="rounded-full pl-3 pr-5 bg-transparent border border-border-subtle text-text-primary hover:bg-bg-tertiary shadow-sm transition-all"
            onClick={() => navigate('/trips/new')}
          >
            <Plus className="w-4 h-4 mr-2 text-text-muted" />
            Plan a trip
          </Button>
        </div>
      )}
    </section>
  );
}
