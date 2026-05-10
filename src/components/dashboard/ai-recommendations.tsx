import * as React from "react";
import { Sparkles } from "lucide-react";
import { DestinationCard } from "@/src/components/ui/card-21";
import { motion } from "framer-motion";

export function AiRecommendations({ onOpenAiDrawer }: { onOpenAiDrawer?: () => void }) {
  const recommendations = [
    { title: "Costa Rica Eco-Tour", stats: "7 days • $1,400 est.", image: "https://images.unsplash.com/photo-1518182170546-076616fd4625?q=80&w=400&fit=crop" },
    { title: "Alpine Lake Retreat", stats: "5 days • $1,100 est.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=400&fit=crop" },
    { title: "Tokyo City Lights", stats: "10 days • $2,800 est.", image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=400&fit=crop" },
  ];

  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-xs font-medium text-text-muted uppercase tracking-widest">Trending For You</h2>
        <Sparkles className="w-4 h-4 text-accent-ai" />
        <span className="text-[10px] uppercase font-bold tracking-wider text-accent-ai bg-accent-ai/10 px-2 py-0.5 rounded-full">AI Matched</span>
      </div>

      <div className="w-full overflow-x-auto snap-x flex gap-6 pb-4 md:px-0 px-2 custom-scrollbar">
        {recommendations.map((rec, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex-shrink-0 w-[240px] h-[360px] md:w-[280px] md:h-[400px] snap-center md:snap-start"
          >
            <DestinationCard
              imageUrl={rec.image}
              location={rec.title}
              stats={rec.stats}
              themeColor="280 50% 30%"
              onClick={() => {
                onOpenAiDrawer?.();
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
