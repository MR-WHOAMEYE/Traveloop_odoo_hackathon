import { Briefcase } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";

export function EmptyTripsState() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-16 h-16 rounded-full bg-bg-tertiary flex items-center justify-center mb-6">
        <Briefcase className="w-8 h-8 text-text-muted" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-2">No trips yet</h3>
      <p className="text-sm text-text-secondary max-w-sm mx-auto mb-8">
        Start planning your next adventure. Build an itinerary, track your budget, and explore the world.
      </p>
      <Button 
        onClick={() => navigate('/trips/new')}
        className="bg-accent-primary text-[#1E1B4B] hover:bg-accent-primary/90 w-full sm:w-auto"
      >
        Plan a Trip
      </Button>
    </div>
  );
}
