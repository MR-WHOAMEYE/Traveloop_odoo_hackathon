import * as React from "react";
import { DestinationCard } from "@/src/components/ui/card-21";
import { motion } from "framer-motion";

export function RegionCarousel() {
  const regions = [
    { name: "Southeast Asia", flag: "🌴", themeColor: "150 50% 25%", stats: "1,245 Hotels • 34 Packages", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=400&fit=crop" },
    { name: "Europe", flag: "🏛️", themeColor: "220 60% 35%", stats: "2,130 Hotels • 89 Packages", image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=400&fit=crop" },
    { name: "Latin America", flag: "🦜", themeColor: "10 60% 40%", stats: "840 Hotels • 22 Packages", image: "https://images.unsplash.com/photo-1518182170546-076616fd4625?q=80&w=400&fit=crop" },
    { name: "Middle East", flag: "🐪", themeColor: "30 60% 35%", stats: "650 Hotels • 14 Packages", image: "https://images.unsplash.com/photo-1512403754473-27835f7b9984?q=80&w=400&fit=crop" },
    { name: "Oceania", flag: "🌊", themeColor: "200 70% 30%", stats: "430 Hotels • 18 Packages", image: "https://images.unsplash.com/photo-1542385151-51bf2cb098e9?q=80&w=400&fit=crop" },
  ];

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-medium text-text-muted uppercase tracking-widest">Explore Regions</h2>
        <a href="#" className="text-sm font-medium text-accent-primary hover:underline">View All</a>
      </div>

      <div className="w-full overflow-x-auto snap-x flex gap-6 pb-4 md:px-0 px-2 custom-scrollbar">
        {regions.map((region, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex-shrink-0 w-[240px] h-[360px] md:w-[280px] md:h-[400px] snap-center md:snap-start"
          >
            <DestinationCard
              imageUrl={region.image}
              location={region.name}
              flag={region.flag}
              stats={region.stats}
              themeColor={region.themeColor}
              href="/dashboard"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
