import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface ThemeToggleProps {
  variant?: "icon" | "full";
  defaultTheme?: "light" | "dark";
  duration?: number;
  buttonSize?: number;
  onThemeChange?: (theme: "light" | "dark") => void;
}

export function ThemeToggle({
  variant = "icon",
  defaultTheme = "dark",
  duration = 600,
  buttonSize = 44,
  onThemeChange,
}: ThemeToggleProps) {
  const [theme, setTheme] = React.useState<"light" | "dark">(defaultTheme);
  const [isToggling, setIsToggling] = React.useState(false);
  const [curtainTheme, setCurtainTheme] = React.useState<"light" | "dark">(defaultTheme);

  // Sync state cleanly if defaultTheme changes or on mount
  React.useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
  }, []);

  const toggleTheme = () => {
    if (isToggling) return;
    setIsToggling(true);

    const nextTheme = theme === "dark" ? "light" : "dark";
    setCurtainTheme(nextTheme);

    // After animation covers the screen (halfway), switch the underlying DOM classes
    setTimeout(() => {
      if (nextTheme === "light") {
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
      }
      setTheme(nextTheme);
      onThemeChange?.(nextTheme);
    }, duration / 2);

    // After full animation, cleanup
    setTimeout(() => {
      setIsToggling(false);
    }, duration);
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        style={{ width: buttonSize, height: buttonSize }}
        className={cn(
          "relative flex items-center justify-center rounded-full bg-bg-tertiary text-text-primary hover:brightness-110 transition-all border border-border-subtle overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary shadow-sm z-10",
        )}
        aria-label="Toggle theme"
        aria-pressed={theme === "light"}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={theme}
            initial={{ y: -20, opacity: 0, rotate: -90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 20, opacity: 0, rotate: 90 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {theme === "dark" ? (
              <Sun className="w-[45%] h-[45%]" />
            ) : (
              <Moon className="w-[45%] h-[45%]" />
            )}
          </motion.div>
        </AnimatePresence>
      </button>

      {/* The Curtain Overlay */}
      <AnimatePresence>
        {isToggling && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: ["-100%", "0%", "100%"] }}
            transition={{ duration: duration / 1000, times: [0, 0.5, 1], ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] pointer-events-none"
            style={{
              backgroundColor: curtainTheme === "light" ? "var(--color-light-bg-primary)" : "var(--color-bg-primary)",
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
