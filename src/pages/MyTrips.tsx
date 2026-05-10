import * as React from "react";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/src/components/layout/page-header";
import { FilterTabs } from "@/src/components/trips/filter-tabs";
import { SortFilterBar } from "@/src/components/trips/sort-filter-bar";
import { TripCardList, TripData } from "@/src/components/trips/trip-card-list";
import { EmptyTripsState } from "@/src/components/trips/empty-state";

// Mock data extending what we might already have
const allTrips: TripData[] = [
  {
    id: "1",
    title: "Euro Backpacking 2024",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&fit=crop",
    dateRange: "Jun 15 - Jul 25, 2024",
    stops: 8,
    budget: { spent: 1200, max: 4500 },
    progress: 40,
    status: "upcoming"
  },
  {
    id: "2",
    title: "Bali Surf Trip",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=600&fit=crop",
    dateRange: "Dec 1 - Dec 14, 2023",
    stops: 3,
    budget: { spent: 2100, max: 2000 },
    progress: 100,
    status: "completed"
  },
  {
    id: "3",
    title: "Costa Rica Retreat",
    image: "https://images.unsplash.com/photo-1518182170546-076616fd4625?q=80&w=600&fit=crop",
    dateRange: "Mar 10 - Mar 20, 2024",
    stops: 2,
    budget: { spent: 800, max: 2500 },
    progress: 10,
    status: "draft"
  },
  {
    id: "4",
    title: "Tokyo Sakura",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&fit=crop",
    dateRange: "Apr 1 - Apr 10, 2024",
    stops: 4,
    budget: { spent: 1800, max: 3000 },
    progress: 75,
    status: "ongoing"
  }
];

export function MyTrips() {
  const [activeTab, setActiveTab] = React.useState("ongoing");
  const [searchOpen, setSearchOpen] = React.useState(false);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const counts = {
    ongoing: allTrips.filter(t => t.status === "ongoing").length,
    upcoming: allTrips.filter(t => t.status === "upcoming").length,
    completed: allTrips.filter(t => t.status === "completed").length,
    drafts: allTrips.filter(t => t.status === "draft").length,
  };

  const filteredTrips = allTrips.filter(t => 
    activeTab === "drafts" ? t.status === "draft" : t.status === activeTab
  );

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="relative">
        <PageHeader title="My Trips" showSaveDraft={false} />
        <div className="fixed right-4 sm:right-6 top-3 md:top-3 z-50 flex items-center">
          <button 
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 text-text-muted hover:text-text-primary transition-colors focus:outline-none"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 pb-20">
        <AnimatePresence>
          {searchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-4"
            >
              <input 
                autoFocus
                type="text" 
                placeholder="Search trips..." 
                className="w-full bg-bg-tertiary border border-border-active rounded-xl px-4 py-3 text-sm text-text-primary outline-none focus:ring-2 focus:ring-accent-primary"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <FilterTabs activeTab={activeTab} setActiveTab={setActiveTab} counts={counts} />
        
        <div className="mt-4">
          <SortFilterBar />
        </div>

        <div className="mt-4">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {filteredTrips.length > 0 ? (
                filteredTrips.map(trip => (
                  <TripCardList key={trip.id} trip={trip} />
                ))
              ) : (
                <EmptyTripsState />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
