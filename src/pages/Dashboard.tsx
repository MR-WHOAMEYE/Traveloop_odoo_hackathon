import * as React from "react";
import { Header } from "@/src/components/layout/header";
import { MobileFab } from "@/src/components/layout/mobile-fab";
import { HeroSection } from "@/src/components/dashboard/hero-section";
import { StatsRow } from "@/src/components/dashboard/stats-row";
import { RegionCarousel } from "@/src/components/dashboard/region-carousel";
import { TripCarousel } from "@/src/components/dashboard/trip-carousel";
import { AiRecommendations } from "@/src/components/dashboard/ai-recommendations";
import { AiTripDrawer } from "@/src/components/dashboard/ai-trip-drawer";
import { motion } from "framer-motion";

export function Dashboard() {
  const [isAiDrawerOpen, setIsAiDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    // Add custom scrollbar styling if not already present
    if (!document.getElementById("custom-scrollbar-style")) {
      const style = document.createElement("style");
      style.id = "custom-scrollbar-style";
      style.innerHTML = `
        .custom-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .custom-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary uppercase-none overflow-x-hidden">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <HeroSection onOpenAiDrawer={() => setIsAiDrawerOpen(true)} />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <StatsRow />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <RegionCarousel />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <TripCarousel />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <AiRecommendations onOpenAiDrawer={() => setIsAiDrawerOpen(true)} />
          </motion.div>
        </motion.div>
      </main>

      <MobileFab onClick={() => setIsAiDrawerOpen(true)} />
      
      <AiTripDrawer 
        isOpen={isAiDrawerOpen} 
        onClose={() => setIsAiDrawerOpen(false)} 
      />
    </div>
  );
}
