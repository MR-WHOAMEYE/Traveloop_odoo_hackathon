import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, X, Facebook, Twitter, Download, Printer, Calendar, Shield } from "lucide-react";
import { Switch } from "@/src/components/ui/switch";

interface ShareDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tripName: string;
}

export function ShareDrawer({ isOpen, onClose, tripName }: ShareDrawerProps) {
  const [isPublic, setIsPublic] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const link = `https://traveloop.app/trip/${tripName.toLowerCase().replace(/\s+/g, '-')}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-overlay z-[100] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-[101] max-h-[90vh] overflow-y-auto bg-bg-secondary rounded-t-2xl shadow-2xl border-t border-border-subtle lg:max-w-md lg:mx-auto lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:rounded-2xl lg:border"
          >
            {/* Mobile drag handle */}
            <div className="w-full flex justify-center pt-3 pb-1 lg:hidden">
              <div className="w-12 h-1.5 bg-border-active rounded-full" />
            </div>

            <div className="p-4 sm:p-6 lg:pt-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary">Share Itinerary</h2>
                <button onClick={onClose} className="p-2 -mr-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Privacy Toggle */}
              <div className="flex items-center justify-between p-4 bg-bg-primary rounded-xl border border-border-subtle mb-6">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-accent-ai" />
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">Make Public</h3>
                    <p className="text-xs text-text-muted mt-0.5">Anyone with the link can view</p>
                  </div>
                </div>
                <Switch checked={isPublic} onCheckedChange={setIsPublic} />
              </div>

              {/* Link Copy */}
              <div className="mb-6">
                <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2 block">Share Link</label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-bg-primary border border-border-subtle rounded-lg px-3 py-2.5 text-sm text-text-muted truncate">
                    {link}
                  </div>
                  <button 
                    onClick={copyToClipboard}
                    className="flex-shrink-0 bg-accent-primary text-[#0F0F0F] rounded-lg px-4 py-2.5 text-sm font-semibold hover:brightness-110 transition-all flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Actions Grid */}
              <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3 block">Export & More</label>
              <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-2">
                <button className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-bg-primary border border-transparent hover:border-border-subtle transition-all group">
                  <div className="w-10 h-10 rounded-full bg-[#E5F3FF] dark:bg-blue-900/20 text-blue-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <Twitter className="w-5 h-5 fill-current" />
                  </div>
                  <span className="text-[10px] font-medium text-text-secondary">Twitter</span>
                </button>
                <button className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-bg-primary border border-transparent hover:border-border-subtle transition-all group">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <span className="text-[10px] font-medium text-text-secondary">WhatsApp</span>
                </button>
                <button className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-bg-primary border border-transparent hover:border-border-subtle transition-all group">
                  <div className="w-10 h-10 rounded-full bg-accent-ai/10 text-accent-ai flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <Download className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-medium text-text-secondary">PDF</span>
                </button>
                <button className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-bg-primary border border-transparent hover:border-border-subtle transition-all group">
                  <div className="w-10 h-10 rounded-full bg-accent-primary/10 text-accent-primary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-medium text-text-secondary">Add to Cal</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
