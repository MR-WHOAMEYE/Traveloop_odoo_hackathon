import * as React from "react";
import { motion, Variants } from "framer-motion";
import { PageHeader } from "@/src/components/layout/page-header";
import { ProfileHero } from "@/src/components/profile/profile-hero";
import { TravelStats } from "@/src/components/profile/travel-stats";
import { PreplannedTrips } from "@/src/components/profile/preplanned-trips";
import { PreviousTripsGrid } from "@/src/components/profile/trip-grid";
import { SettingsList } from "@/src/components/profile/settings-list";
import { DangerZone } from "@/src/components/profile/danger-zone";
import { mockUser } from "@/src/data/mock-user";
import { Button } from "@/src/components/ui/button";
import { Edit2 } from "lucide-react";

export function Profile() {
  const [profile, setProfile] = React.useState(mockUser);
  const [isEditing, setIsEditing] = React.useState(false);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSave = async (data: Partial<typeof mockUser>) => {
    setProfile(prev => ({ ...prev, ...data }));
    setIsEditing(false);
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const slideUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="relative">
        <PageHeader title="Profile" showSaveDraft={false} />
        {/* Header overrides - add edit button */}
        <div className="fixed right-4 sm:right-6 top-3 md:top-3 z-50">
           <Button variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)} className="text-text-muted hover:text-text-primary">
              <Edit2 className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">{isEditing ? "Viewing" : "Edit"}</span>
           </Button>
        </div>
      </div>
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 lg:mt-8 pb-20">
        <motion.div variants={staggerContainer} initial="hidden" animate="show">
          
          <motion.div variants={slideUp}>
            <ProfileHero 
              profile={profile} 
              isEditing={isEditing} 
              onSave={handleSave}
              onCancelEdit={() => setIsEditing(false)}
            />
          </motion.div>

          <motion.div variants={slideUp}>
            <TravelStats stats={profile.stats} />
          </motion.div>

          <motion.div variants={slideUp}>
            <PreplannedTrips />
          </motion.div>

          <motion.div variants={slideUp}>
            <PreviousTripsGrid />
          </motion.div>

          <motion.div variants={slideUp}>
            <SettingsList />
          </motion.div>

          <motion.div variants={slideUp}>
            <DangerZone />
          </motion.div>

        </motion.div>
      </main>
    </div>
  );
}
