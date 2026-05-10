import * as React from "react";
import { PageHeader } from "@/src/components/layout/page-header";
import { TripForm } from "@/src/components/create-trip/trip-form";
import { AiSuggestionGrid } from "@/src/components/create-trip/ai-suggestion-grid";
import { motion } from "framer-motion";

export function CreateTrip() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary pb-24 md:pb-12">
      <PageHeader title="Plan a New Trip" showSaveDraft />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 lg:mt-10">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <TripForm />
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
          >
            <AiSuggestionGrid />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
