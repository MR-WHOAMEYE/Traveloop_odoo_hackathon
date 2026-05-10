import * as React from "react";
import { Search, Bell, LogOut, User } from "lucide-react";
import { TraveloopLogo } from "@/src/components/auth/traveloop-logo";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { MenuToggleIcon } from "@/src/components/ui/menu-toggle-icon";
import { NavDrawer } from "@/src/components/layout/nav-drawer";

export function Header() {
  const [isSearchFocused, setIsSearchFocused] = React.useState(false);
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 h-16 w-full bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Menu toggle + Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center justify-center w-10 h-10 -ml-2 rounded-lg hover:bg-bg-tertiary transition-colors"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <MenuToggleIcon
                open={menuOpen}
                className="w-6 h-6 text-text-primary"
                duration={500}
              />
            </button>
            <Link to="/dashboard" className="flex items-center gap-2">
              <TraveloopLogo showText={false} iconClassName="w-6 h-6 text-accent-primary" />
              <span className="text-lg font-semibold text-text-primary hidden sm:block">
                Traveloop
              </span>
            </Link>
          </div>

          {/* Center: Search (Desktop) */}
          <div className="hidden md:flex flex-1 justify-center px-8">
          <div
            className={`relative flex items-center bg-bg-tertiary rounded-full h-10 transition-all duration-200 overflow-hidden ${
              isSearchFocused ? "w-[28rem] ring-2 ring-accent-primary/30" : "w-96"
            }`}
          >
            <div className="absolute left-3">
              <Search className="w-4 h-4 text-text-muted" />
            </div>
            <input
              type="text"
              placeholder="Search trips, cities, or activities..."
              className="w-full h-full bg-transparent pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-4 flex-shrink-0">
          <button className="md:hidden p-2 text-text-muted hover:text-text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
          <button className="relative p-2 text-text-muted hover:text-text-primary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent-danger border-2 border-bg-primary"></span>
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-9 h-9 rounded-full bg-accent-primary flex items-center justify-center text-gray-900 font-medium text-sm hover:brightness-110 transition-all shadow-sm"
            >
              TK
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 5 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-2 w-48 bg-bg-secondary border border-border-subtle shadow-xl rounded-xl py-1 overflow-hidden z-50 origin-top-right"
                >
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate('/profile');
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-bg-tertiary flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <User className="w-4 h-4 text-text-muted" />
                    My Profile
                  </button>
                  <div className="h-px bg-border-subtle my-1" />
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate('/auth'); // Default auth route
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-accent-danger hover:bg-accent-danger/10 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      </header>
      <NavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
