import * as React from "react";
import { Sparkles } from "lucide-react";
import { BuilderHeader } from "@/src/components/builder/builder-header";
import { StopList } from "@/src/components/builder/stop-list";
import { StopData } from "@/src/components/builder/stop-card";
import { TripMap } from "@/src/components/builder/trip-map";

const initialStops: StopData[] = [
  {
    id: "stop-1",
    name: "Tokyo",
    budget: { spent: 450, max: 600 },
    days: [
      {
        id: "day-1",
        label: "Day 1 — Mon, Mar 15",
        activities: [
          { id: "a1", time: "09:00", name: "Meiji Shrine", cost: 0, category: "sightseeing" },
          { id: "a2", time: "12:30", name: "Sushi Dai", cost: 65, category: "food" },
        ]
      },
      {
        id: "day-2",
        label: "Day 2 — Tue, Mar 16",
        activities: [
          { id: "a3", time: "10:00", name: "Shinjuku Gyoen", cost: 5, category: "sightseeing" },
          { id: "a4", time: "19:00", name: "Omoide Yokocho", cost: 35, category: "nightlife" },
        ]
      }
    ]
  },
  {
    id: "stop-2",
    name: "Kyoto",
    budget: { spent: 200, max: 500 },
    days: [
      {
        id: "day-3",
        label: "Day 3 — Wed, Mar 17",
        activities: [
          { id: "a5", time: "08:00", name: "Shinkansen to Kyoto", cost: 120, category: "transport" },
          { id: "a6", time: "14:00", name: "Fushimi Inari", cost: 0, category: "sightseeing" },
          { id: "a7", time: "19:30", name: "Gion Dinner", cost: 85, category: "food" }
        ]
      }
    ]
  }
];

export function ItineraryBuilder() {
  const [tripName, setTripName] = React.useState("Japan Spring Tour");
  const [viewMode, setViewMode] = React.useState<"list" | "map" | "timeline">("list");
  const [stops, setStops] = React.useState<StopData[]>(initialStops);

  // For mobile layout toggle
  const [mobileMapExpanded, setMobileMapExpanded] = React.useState(false);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col h-screen overflow-hidden">
      <BuilderHeader 
        tripName={tripName} 
        onTripNameChange={setTripName}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />
      
      <main className="flex-1 flex overflow-hidden relative">
        {/* Mobile Map Top Section */}
        <div className={`lg:hidden w-full transition-all duration-300 ease-in-out border-b border-border-subtle relative z-10 ${mobileMapExpanded ? 'h-[60vh]' : 'h-[200px]'} ${viewMode === 'list' && !mobileMapExpanded ? 'block' : 'hidden md:block'}`}>
           <div className="absolute inset-0">
             <TripMap stops={stops} />
           </div>
           <button 
             onClick={() => setMobileMapExpanded(!mobileMapExpanded)}
             className="absolute bottom-3 right-3 px-3 py-1.5 bg-bg-primary/90 rounded-lg text-xs font-medium text-text-primary backdrop-blur border border-border-subtle shadow-sm z-20"
           >
             {mobileMapExpanded ? "Collapse" : "Expand"}
           </button>
        </div>

        {/* LEFT PANE (List) */}
        <div className={`w-full lg:w-[480px] lg:shrink-0 flex flex-col h-full overflow-y-auto custom-scrollbar p-3 md:p-4 lg:p-6 pb-24 ${viewMode === 'map' ? 'hidden lg:flex' : 'flex'}`}>
          <StopList stops={stops} setStops={setStops} />
        </div>

        {/* RIGHT PANE (Map - Desktop) */}
        <div className={`hidden lg:block flex-1 p-6 pl-0 relative ${viewMode === 'list' ? 'lg:block' : 'block'}`}>
          <div className="w-full h-full relative overflow-hidden">
             <TripMap stops={stops} />
            
            {/* AI Optimize FAB */}
            <button className="absolute top-4 right-4 w-12 h-12 rounded-full bg-accent-ai flex items-center justify-center shadow-lg hover:scale-110 transition-transform group tooltip-trigger z-10">
              <Sparkles className="w-5 h-5 text-[#1E1B4B]" />
              <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-bg-primary border border-border-subtle px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-text-primary shadow-xl">
                Optimize Route
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
