import { DestinationCard } from "@/src/components/ui/card-21";

export function PreplannedTrips() {
  const preplanned = [
    { title: "Costa Rica Eco-Tour", image: "https://images.unsplash.com/photo-1518182170546-076616fd4625?q=80&w=400&fit=crop" },
    { title: "Alpine Lake Retreat", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=400&fit=crop" },
    { title: "Tokyo City Lights", image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=400&fit=crop" },
  ];

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-medium uppercase tracking-widest text-text-muted">Preplanned Trips</h2>
        <a href="#" className="text-sm font-medium text-accent-primary hover:underline">View All</a>
      </div>
      
      <div className="w-full overflow-x-auto snap-x flex gap-4 pb-4 px-1 custom-scrollbar">
        {preplanned.map((trip, idx) => (
          <div key={idx} className="flex-shrink-0 w-[240px] h-[340px] snap-center">
            <DestinationCard
              imageUrl={trip.image}
              location={trip.title}
              stats="Not Started"
              themeColor="220 50% 30%"
              href="/trips/mock"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
