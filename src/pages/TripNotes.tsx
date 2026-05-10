import React, { useState } from "react";
import { ChevronLeft, Plus, StickyNote, Pencil, Trash, Sparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const TABS = ["All", "By Day", "By Stop"];

const NOTES = [
  { id: 1, title: "Hotel Check-in Details", category: "Booking", date: "2 hours ago", preview: "Reservation #48291. Early check-in requested but not guaranteed. Try arriving after 2pm.", tag: "Tokyo Stop" },
  { id: 2, title: "Day 3 Journal", category: "Journal", date: "1 day ago", preview: "The temple at sunrise was absolutely breathtaking. We woke up early to beat the crowds and it was worth it. Had some amazing street food afterwards...", tag: "Day 3", long: true },
  { id: 3, title: "Train Tickets", category: "Reminder", date: "3 days ago", preview: "Pick up JR Pass at terminal 2 info desk before taking the Narita Express.", tag: "Day 1" }
];

export function TripNotes() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className="min-h-screen bg-bg-primary pb-24 sm:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 h-14 bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle flex items-center px-4">
        <button onClick={() => navigate(-1)} className="p-1.5 -ml-1.5 rounded-full hover:bg-bg-tertiary text-text-muted hover:text-text-primary mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-text-primary">Trip Notes</h1>
      </header>

      <main className="max-w-2xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Filter Tabs */}
        <div className="flex gap-2">
          {TABS.map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === tab ? 'bg-bg-tertiary text-text-primary' : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/50'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Notes List */}
        <div className="space-y-4">
          {NOTES.map(note => (
            <div key={note.id} className="bg-bg-secondary rounded-xl p-5 border border-border-subtle group">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <StickyNote className="w-4 h-4 text-accent-primary" />
                  <h3 className="text-base font-semibold text-text-primary">{note.title}</h3>
                </div>
                <span className="text-xs text-text-muted">{note.date}</span>
              </div>
              
              <p className="text-sm text-text-secondary line-clamp-3 mb-4 leading-relaxed">
                {note.preview}
              </p>
              
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-bg-tertiary text-[11px] font-medium text-text-secondary uppercase tracking-wider">{note.category}</span>
                  <span className="px-2 py-1 rounded bg-accent-primary/10 text-[11px] font-medium text-accent-primary">{note.tag}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  {note.long && (
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent-ai/10 text-accent-ai hover:bg-accent-ai/20 transition-colors text-xs font-medium mr-2">
                      <Sparkles className="w-3.5 h-3.5" /> Summarize
                    </button>
                  )}
                  <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-md transition-colors"><Pencil className="w-4 h-4" /></button>
                  <button className="p-1.5 text-text-muted hover:text-accent-danger hover:bg-accent-danger/10 rounded-md transition-colors"><Trash className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Add Note Button */}
      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40">
        <button className="w-14 h-14 bg-text-primary text-bg-primary rounded-full shadow-[0_4px_20px_-5px_rgba(0,0,0,0.5)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform">
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
