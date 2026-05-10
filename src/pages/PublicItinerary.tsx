import React from "react";
import { ChevronLeft, MapPin, Calendar, Wallet, Heart, Copy, Bookmark, Share2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export function PublicItinerary() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-bg-primary pb-24 sm:pb-8">
      {/* Cover Section */}
      <div className="relative h-[300px] w-full">
        <img 
          src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1994&auto=format&fit=crop" 
          alt="Tokyo" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {/* Floating Back Button */}
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Floating Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors">
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute bottom-6 left-4 sm:left-8 pr-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-md mb-2">Tokyo Full Experience</h1>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent-primary overflow-hidden border-2 border-white/20">
              <img src="https://i.pravatar.cc/150?u=sarah" alt="Sarah W." className="w-full h-full object-cover" />
            </div>
            <div className="text-sm text-white/90 drop-shadow-md">
              <span className="font-semibold">Sarah W.</span> • Published Mar 10, 2026
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 space-y-8">
        {/* Stats Row */}
        <div className="bg-bg-secondary rounded-xl p-4 sm:p-6 shadow-xl flex flex-wrap gap-4 sm:gap-8 items-center justify-center border border-border-subtle">
          <div className="flex items-center gap-2 text-text-primary">
            <Calendar className="w-5 h-5 text-text-muted" />
            <span className="font-medium">7 Days</span>
          </div>
          <div className="flex items-center gap-2 text-text-primary">
            <MapPin className="w-5 h-5 text-text-muted" />
            <span className="font-medium">3 Cities</span>
          </div>
          <div className="flex items-center gap-2 text-text-primary">
            <Wallet className="w-5 h-5 text-text-muted" />
            <span className="font-medium font-mono">$2,400 est.</span>
          </div>
          <div className="flex items-center gap-2 text-text-primary hidden sm:flex">
            <Heart className="w-4 h-4 text-text-muted" />
            <span className="font-medium">1.2k likes</span>
          </div>
          <div className="flex items-center gap-2 text-text-primary hidden sm:flex">
            <Copy className="w-4 h-4 text-text-muted" />
            <span className="font-medium">234 clones</span>
          </div>
        </div>

        {/* Desktop Layout split */}
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Day-by-Day Summary */}
          <div className="flex-1 space-y-8">
            <h2 className="text-2xl font-bold text-text-primary">Itinerary</h2>
            
            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-accent-primary">
                <div className="absolute w-4 h-4 rounded-full bg-accent-primary -left-[9px] top-1 border-4 border-bg-primary" />
                <h3 className="text-xl font-semibold text-text-primary mb-4">Day 1 — Tokyo Arrival</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <span className="text-sm font-mono text-text-muted shrink-0 w-16 pt-0.5">14:00</span>
                    <div>
                      <h4 className="font-medium text-text-primary">Narita Airport (NRT)</h4>
                      <p className="text-sm text-text-secondary mt-1">Arrival and pickup JR Pass</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-sm font-mono text-text-muted shrink-0 w-16 pt-0.5">16:30</span>
                    <div>
                      <h4 className="font-medium text-text-primary">Check-in at Shinjuku Hotel</h4>
                      <p className="text-sm text-text-secondary mt-1">Rest and freshen up</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-sm font-mono text-text-muted shrink-0 w-16 pt-0.5">19:00</span>
                    <div>
                      <h4 className="font-medium text-text-primary">Dinner in Omoide Yokocho</h4>
                      <p className="text-sm text-text-secondary mt-1">Yakitori and drinks in the alley</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative pl-6 border-l-2 border-border-subtle">
                <div className="absolute w-4 h-4 rounded-full bg-border-subtle -left-[9px] top-1 border-4 border-bg-primary" />
                <h3 className="text-xl font-semibold text-text-primary mb-4">Day 2 — Shibuya & Harajuku</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <span className="text-sm font-mono text-text-muted shrink-0 w-16 pt-0.5">10:00</span>
                    <div>
                      <h4 className="font-medium text-text-primary">Meiji Shrine</h4>
                      <p className="text-sm text-text-secondary mt-1">Morning walk through the forest</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <button className="w-full py-4 rounded-xl border-2 border-dashed border-border-subtle text-text-secondary font-medium hover:border-text-muted hover:text-text-primary transition-colors">
              Show All 7 Days
            </button>
          </div>

          {/* Map Preview */}
          <div className="w-full md:w-80 shrink-0">
            <div className="sticky top-20 rounded-xl overflow-hidden shadow-sm h-[300px] md:h-[400px] bg-bg-tertiary flex items-center justify-center relative">
              {/* Map Placeholder Image */}
              <img src="https://static.wixstatic.com/media/2c3a5d_8a5e824cffde4cafa2241aa2dd0a57e3~mv2.jpg/v1/fill/w_980,h_513,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/2c3a5d_8a5e824cffde4cafa2241aa2dd0a57e3~mv2.jpg" alt="Map Route" className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-primary/50" />
              <div className="absolute bottom-4 px-4 w-full">
                 <button className="w-full py-3 bg-bg-primary/90 backdrop-blur text-text-primary rounded-lg shadow-sm font-medium flex justify-center items-center gap-2">
                   <MapPin className="w-4 h-4" /> View Map Route
                 </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Clone CTA (Floating/Sticky) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-bg-primary/90 backdrop-blur-md border-t border-border-subtle z-50 flex justify-center">
        <button className="w-full max-w-md bg-accent-ai text-black font-semibold py-3.5 rounded-xl shadow-[0_0_20px_-5px_var(--color-accent-ai)] hover:bg-accent-ai/90 transition-colors flex items-center justify-center gap-2 text-base">
          <Copy className="w-5 h-5" /> Copy This Trip
        </button>
      </div>
    </div>
  );
}
