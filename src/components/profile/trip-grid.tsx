import * as React from "react"
import { motion } from "framer-motion"

export function PreviousTripsGrid() {
  const previous = [
    { name: "Kyoto Autumn", date: "Nov 2023", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400&fit=crop" },
    { name: "Roman Holiday", date: "Jul 2023", image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=400&fit=crop" },
    { name: "Bali Escape", date: "Feb 2023", image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=400&fit=crop" },
  ];

  return (
    <div className="mt-8">
      <h2 className="text-xs font-medium uppercase tracking-widest text-text-muted mb-4">Previous Trips</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {previous.map((trip, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.02 }}
            className="group bg-bg-secondary border border-border-subtle rounded-xl overflow-hidden cursor-pointer"
          >
            <div className="h-[120px] overflow-hidden">
              <img src={trip.image} alt={trip.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold text-text-primary">{trip.name}</h3>
              <p className="text-xs text-text-muted mt-0.5">{trip.date}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
