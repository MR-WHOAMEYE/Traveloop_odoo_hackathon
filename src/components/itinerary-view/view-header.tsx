import * as React from "react";
import { ChevronLeft, Share2, Pencil, MoreVertical, Wallet, Package, FileText, Receipt } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ShareDrawer } from "./share-drawer";
import { motion, AnimatePresence } from "framer-motion";

export function ViewHeader({ tripName, tripId }: { tripName: string, tripId: string }) {
  const navigate = useNavigate();
  const [isShareOpen, setIsShareOpen] = React.useState(false);
  const [showMoreMenu, setShowMoreMenu] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMoreMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 h-14 w-full bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-1.5 -ml-1.5 rounded-full hover:bg-bg-tertiary transition-colors text-text-muted hover:text-text-primary"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-text-primary truncate max-w-[200px] md:max-w-xs">
            {tripName}
          </h1>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <button onClick={() => setIsShareOpen(true)} className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-full transition-colors flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline text-sm font-medium">Share</span>
          </button>
          <button 
            onClick={() => navigate(`/trips/${tripId}/builder`)}
            className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-full transition-colors flex items-center gap-2"
          >
            <Pencil className="w-4 h-4" />
            <span className="hidden sm:inline text-sm font-medium">Edit</span>
          </button>
          <div className="relative" ref={menuRef}>
            <button 
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {showMoreMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 5 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-2 w-48 bg-bg-secondary border border-border-subtle shadow-xl rounded-xl py-1 overflow-hidden z-50 origin-top-right flex flex-col"
                >
                  <button onClick={() => navigate(`/trips/${tripId}/budget`)} className="w-full text-left px-4 py-2.5 text-sm text-text-primary hover:bg-bg-tertiary flex items-center gap-3 transition-colors">
                    <Wallet className="w-4 h-4 text-accent-primary" /> Budget
                  </button>
                  <button onClick={() => navigate(`/trips/${tripId}/packing`)} className="w-full text-left px-4 py-2.5 text-sm text-text-primary hover:bg-bg-tertiary flex items-center gap-3 transition-colors">
                    <Package className="w-4 h-4 text-emerald-500" /> Packing List
                  </button>
                  <button onClick={() => navigate(`/trips/${tripId}/notes`)} className="w-full text-left px-4 py-2.5 text-sm text-text-primary hover:bg-bg-tertiary flex items-center gap-3 transition-colors">
                    <FileText className="w-4 h-4 text-amber-500" /> Trip Notes
                  </button>
                  <div className="h-px bg-border-subtle my-1 w-full" />
                  <button onClick={() => navigate(`/trips/${tripId}/invoice`)} className="w-full text-left px-4 py-2.5 text-sm text-text-primary hover:bg-bg-tertiary flex items-center gap-3 transition-colors">
                    <Receipt className="w-4 h-4 text-text-muted" /> Invoices
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>
      <ShareDrawer isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} tripName={tripName} />
    </>
  );
}

