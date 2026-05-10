import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { GlowCard } from "@/src/components/ui/spotlight-card";
import { FloatingPaths } from "@/src/components/auth/floating-paths";
import { TraveloopLogo } from "@/src/components/auth/traveloop-logo";
import { SocialAuth } from "@/src/components/auth/social-auth";
import { AuthSeparator } from "@/src/components/auth/auth-separator";
import { AuthForm } from "@/src/components/auth/auth-form";

export function AuthPage() {
  const [mode, setMode] = useState<"login" | "register" | "recover">("login");

  return (
    <div className="min-h-screen w-full bg-bg-primary text-text-primary flex">
      {/* Left Panel (Desktop Only) */}
      <div className="hidden lg:flex w-1/2 bg-bg-secondary relative flex-col justify-between p-12 overflow-hidden border-r border-border-subtle">
        <FloatingPaths position={1} />
        
        <div className="relative z-10">
          <TraveloopLogo />
        </div>

        <div className="relative z-10 max-w-lg mb-12">
          <GlowCard size="md" glowColor="purple">
            <blockquote className="space-y-4">
              <p className="text-lg italic text-text-secondary leading-relaxed">
                "Traveloop turned our chaotic group trip into a perfect 3-city adventure. The AI route optimizer alone saved us 12 hours."
              </p>
              <footer className="text-text-primary font-medium">
                — Sarah Chen, <span className="text-text-muted font-normal">Backpacker</span>
              </footer>
            </blockquote>
          </GlowCard>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/2 relative flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="absolute top-4 left-4 sm:top-8 sm:left-8">
          <Button variant="ghost" className="gap-2 text-text-secondary hover:text-text-primary transition-colors">
            <ChevronLeft className="w-4 h-4" />
            Home
          </Button>
        </div>

        <motion.div 
          className="w-full max-w-sm space-y-8 mt-12 sm:mt-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex flex-col space-y-2 text-center lg:text-left">
            <div className="lg:hidden flex justify-center pb-6">
              <TraveloopLogo />
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="text-2xl font-semibold tracking-tight text-text-primary mb-2">
                  {mode === "recover" ? "Recover Password" : "Sign In or Join Now!"}
                </h1>
                <p className="text-sm text-text-secondary">
                  {mode === "recover" 
                    ? "Enter your email to receive a reset link" 
                    : "Plan your next adventure with AI-powered itineraries."}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col w-full">
            {mode !== "recover" && (
              <>
                <SocialAuth />
                <AuthSeparator />
              </>
            )}
            <AuthForm mode={mode} setMode={setMode} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
