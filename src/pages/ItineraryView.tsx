import * as React from "react";
import { useParams } from "react-router-dom";
import { ViewHeader } from "../components/itinerary-view/view-header";
import { TripOverviewMap } from "../components/itinerary-view/trip-overview-map";
import { ViewToggle } from "../components/itinerary-view/view-toggle";
import { TimelineView } from "../components/itinerary-view/timeline-view";
import { CompactView } from "../components/itinerary-view/compact-view";
import { MapViewMode } from "../components/itinerary-view/map-view-mode";
import { QuickNav } from "../components/itinerary-view/quick-nav";
import { DayData } from "../components/itinerary-view/day-section";

// Mock Data
const MOCK_TRIP = {
  id: "trip-123",
  name: "Japan Essentials",
  stops: [
    { id: "day-1", city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, dayStart: 1 },
    { id: "day-4", city: "Kyoto", country: "Japan", lat: 35.0116, lng: 135.7681, dayStart: 4 },
  ],
  days: [
    {
      id: "day-1",
      dayNumber: 1,
      city: "Tokyo, Japan",
      dateStr: "Mon, Mar 15",
      activities: [
        { id: "a1", time: "09:00", name: "Meiji Shrine", location: "Shibuya", duration: "2h", category: "sightseeing", cost: 0, lat: 35.6764, lng: 139.6993, note: "Go early to avoid crowds. Free entry." },
        { id: "a2", time: "12:00", name: "Sushi Zanmai", location: "Tsukiji", duration: "1.5h", category: "food", cost: 45, lat: 35.6655, lng: 139.7707 },
        { id: "a3", time: "18:00", name: "Golden Gai Bar Hopping", location: "Shinjuku", duration: "3h", category: "nightlife", cost: 120, lat: 35.6938, lng: 139.7034 },
      ],
      travel: { type: "train", destination: "Kyoto", details: "Shinkansen Nozomi (2h 15m)", cost: 130 }
    },
    {
      id: "day-4",
      dayNumber: 4,
      city: "Kyoto, Japan",
      dateStr: "Thu, Mar 18",
      activities: [
        { id: "a4", time: "08:30", name: "Fushimi Inari Taisha", location: "Fushimi", duration: "3h", category: "sightseeing", cost: 0, lat: 34.9671, lng: 135.7727 },
        { id: "a5", time: "13:00", name: "Nishiki Market", location: "Nakagyo", duration: "2h", category: "shopping", cost: 30, lat: 35.0045, lng: 135.7649 },
      ]
    }
  ] as DayData[]
};

export function ItineraryView() {
  const { id } = useParams();
  const [view, setView] = React.useState<"timeline" | "map" | "compact">("timeline");
  const [activeDayId, setActiveDayId] = React.useState<string>("day-1");

  // Flat list of all activities for the full-screen map mode
  const allActivities = React.useMemo(() => MOCK_TRIP.days.flatMap(d => d.activities), []);

  const handleJumpToDay = (dayNumber: number) => {
    const day = MOCK_TRIP.days.find(d => d.dayNumber === dayNumber);
    if (day) {
      setActiveDayId(day.id);
      setView("timeline");
      
      // Smooth scroll to element after a brief timeout to ensure render
      setTimeout(() => {
        const el = document.getElementById(day.id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 120; // offset for sticky headers
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 50);
    }
  };

  // Setup intersection observer to update active day on scroll
  React.useEffect(() => {
    if (view !== "timeline") return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the day section that is intersecting the most
        let maxIntersection = 0;
        let mostVisibleId = activeDayId;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxIntersection) {
            maxIntersection = entry.intersectionRatio;
            mostVisibleId = entry.target.id;
          }
        });

        if (maxIntersection > 0 && mostVisibleId !== activeDayId) {
          setActiveDayId(mostVisibleId);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    MOCK_TRIP.days.forEach(day => {
      const el = document.getElementById(day.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [view, activeDayId]);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <ViewHeader tripName={MOCK_TRIP.name} tripId={id || ""} />

      {/* Hero Map Container */}
      {view !== "map" && (
        <div className="relative w-full h-[200px] lg:h-[350px] overflow-hidden">
          <TripOverviewMap 
            stops={MOCK_TRIP.stops} 
            activeDayId={activeDayId} 
            onJumpToDay={handleJumpToDay}
          />
        </div>
      )}

      {/* Map Mode Override */}
      {view === "map" && (
        <MapViewMode 
          center={[137.7, 35.3]} // roughly center of Japan for demo
          zoom={5}
          routeCoords={MOCK_TRIP.stops.map(s => [s.lng, s.lat])}
          activities={allActivities as any}
          onClose={() => setView("timeline")}
        />
      )}

      {view !== "map" && (
        <>
          <ViewToggle view={view} setView={setView} />
          <div className="pb-24 lg:pb-8">
            {view === "timeline" ? (
              <TimelineView days={MOCK_TRIP.days as any} />
            ) : (
              <CompactView days={MOCK_TRIP.days as any} />
            )}
          </div>
          
          <QuickNav 
            days={MOCK_TRIP.days as any} 
            activeDayId={activeDayId} 
            onDayClick={(dayId) => {
               const day = MOCK_TRIP.days.find(d => d.id === dayId);
               if(day) handleJumpToDay(day.dayNumber);
            }} 
          />
        </>
      )}
    </div>
  );
}
