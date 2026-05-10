import React from "react";
import { DestinationCard } from "../components/ui/card-21";
import { CitySearchInput } from "@/src/components/search/city-search-input";
import { useNavigate } from "react-router-dom";

const CHIPS = ["Trending", "Adventure", "Budget", "Luxury", "Family", "Solo", "Foodie"];

const COMMUNITY_TRIPS = [
  { id: "pub1", title: "Tokyo Full Experience", author: "Sarah W.", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1994&auto=format&fit=crop", theme: "340 70% 30%", stats: "7 days • $1,400 • 234 likes", flag: "🇯🇵" },
  { id: "pub2", title: "Alpine Hiking", author: "Mark T.", image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2076&auto=format&fit=crop", theme: "200 60% 25%", stats: "5 days • $800 • 156 likes", flag: "🇨🇭" },
  { id: "pub3", title: "Bali Retreat", author: "Jenny R.", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop", theme: "150 50% 25%", stats: "10 days • $1,200 • 412 likes", flag: "🇮🇩" },
  { id: "pub4", title: "NYC Weekend", author: "Alex K.", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop", theme: "280 40% 35%", stats: "3 days • $900 • 89 likes", flag: "🇺🇸" },
];

export function Community() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg-primary pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl font-bold text-text-primary mb-4">Discover Trips</h1>
          <p className="text-text-secondary mb-8">Discover, clone, and remix the best itineraries or find a new destination.</p>
          
          <div className="max-w-xl mx-auto w-full">
            <CitySearchInput
              onSelect={(city) => {
                if (city.wikiDataId) {
                  navigate(`/search?city=${city.wikiDataId}&lat=${city.lat}&lng=${city.lng}`);
                }
              }}
              placeholder="Try 'Tokyo' or 'Barcelona'..."
              className="scale-110"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar">
          {CHIPS.map((chip, idx) => (
            <button 
              key={chip}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${idx === 0 ? 'bg-accent-ai/20 text-accent-ai' : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'}`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Trip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMUNITY_TRIPS.map(trip => (
            <div key={trip.id} className="h-80">
              <DestinationCard 
                imageUrl={trip.image}
                location={trip.title}
                flag={trip.flag}
                stats={trip.stats}
                themeColor={trip.theme}
                href={`/trips/public/${trip.id}`}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
