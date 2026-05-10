import * as React from "react";
import { ThemeToggle } from "@/src/components/ui/curtain-theme-toggle";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/src/lib/utils";

export function ThemeSettingRow() {
  const [theme, setTheme] = React.useState<"light" | "dark">("dark");

  // Sync with DOM on mount
  React.useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
  }, []);

  const handleThemeChange = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-5 gap-4">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-text-primary">Appearance</h3>
        <p className="text-xs text-text-muted">Choose your preferred color scheme</p>
        <div className="flex items-center gap-2 mt-2">
          <span className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
            theme === "dark" 
              ? "bg-bg-tertiary text-text-secondary" 
              : "bg-accent-ai/10 text-accent-ai"
          )}>
            {theme === "dark" ? <Moon size={12} /> : <Sun size={12} />}
            {theme === "dark" ? "Night Flight" : "Day Trip"}
          </span>
        </div>
      </div>
      
      <div className="self-end sm:self-center">
        <ThemeToggle
          variant="icon"
          defaultTheme={theme}
          duration={600}
          buttonSize={44}
          onThemeChange={handleThemeChange}
        />
      </div>
    </div>
  );
}
