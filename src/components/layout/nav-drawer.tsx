import * as React from "react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  Compass,
  Globe,
  HelpCircle,
  X,
  Map,
} from "lucide-react";
import { ThemeToggle } from "@/src/components/ui/curtain-theme-toggle";
import { TraveloopLogo } from "@/src/components/auth/traveloop-logo";

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Briefcase, label: "My Trips", href: "/trips" },
  { icon: PlusCircle, label: "Plan New Trip", href: "/trips/new" },
  { icon: Compass, label: "Discover", href: "/search" },
  { icon: Globe, label: "Templates", href: "/community" },
];

export function NavDrawer({ open, onClose }: NavDrawerProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 left-0 h-full w-full sm:w-[280px] bg-bg-secondary z-50 shadow-2xl flex flex-col"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between h-14 px-4 border-b border-border-subtle">
              <div className="flex items-center gap-2">
                <TraveloopLogo showText={false} iconClassName="w-5 h-5 text-accent-primary" />
                <span className="font-semibold text-text-primary">Traveloop</span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg hover:bg-bg-tertiary transition-colors flex items-center justify-center"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>

            {/* Nav Items */}
            <div className="flex-1 py-4 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={onClose}
                    className={`
                      flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors
                      ${isActive
                        ? "bg-accent-primary/10 text-accent-primary border-l-2 border-accent-primary"
                        : "text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Bottom Section */}
            <div className="border-t border-border-subtle p-4 space-y-2">
              {/* Theme Toggle */}
              <div className="flex items-center justify-between px-2 py-2">
                <span className="text-sm text-text-secondary">Appearance</span>
                <ThemeToggle
                  variant="icon"
                  defaultTheme="dark"
                  duration={600}
                  buttonSize={36}
                />
              </div>

              <Link
                to="/help"
                onClick={onClose}
                className="flex items-center gap-3 px-2 py-2 rounded-lg text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
              >
                <HelpCircle className="w-5 h-5" />
                <span className="font-medium">Help & Support</span>
              </Link>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
