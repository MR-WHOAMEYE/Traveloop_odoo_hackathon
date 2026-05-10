import * as React from "react";
import { Plus } from "lucide-react";

export function MobileFab({ onClick }: { onClick: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-40 md:hidden">
      <button
        onClick={onClick}
        className="w-14 h-14 rounded-full bg-accent-ai flex items-center justify-center text-[#1E1B4B] shadow-[0_4px_20px_rgba(167,139,250,0.4)] active:scale-95 transition-transform"
      >
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
