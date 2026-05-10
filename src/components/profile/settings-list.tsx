import * as React from "react"
import { Switch } from "@/src/components/ui/switch"
import { ThemeSettingRow } from "./theme-setting-row";

export function SettingsList() {
  const [notifications, setNotifications] = React.useState(true);
  const [emailUpdates, setEmailUpdates] = React.useState(false);
  const [unit, setUnit] = React.useState<"km" | "miles">("km");

  return (
    <div className="mt-8">
      <h2 className="text-xs font-medium uppercase tracking-widest text-text-muted mb-4 px-2">Settings</h2>
      
      <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 divide-y divide-border-subtle">
        
        <ThemeSettingRow />

        <div className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-text-primary">Language</h3>
            <p className="text-xs text-text-muted mt-0.5">Choose your preferred language</p>
          </div>
          <select className="bg-bg-tertiary border border-border-active rounded-md px-3 py-1.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-accent-primary">
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
            <option>Japanese</option>
          </select>
        </div>

        <div className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-text-primary">Currency</h3>
            <p className="text-xs text-text-muted mt-0.5">Your default currency for estimates</p>
          </div>
          <select className="bg-bg-tertiary border border-border-active rounded-md px-3 py-1.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-accent-primary">
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
            <option>JPY (¥)</option>
          </select>
        </div>

        <div className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-text-primary">Push Notifications</h3>
            <p className="text-xs text-text-muted mt-0.5">Get alerts for upcoming trips</p>
          </div>
          <Switch 
            checked={notifications} 
            onCheckedChange={setNotifications} 
          />
        </div>

        <div className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-text-primary">Email Updates</h3>
            <p className="text-xs text-text-muted mt-0.5">Receive newsletters and inspiration</p>
          </div>
          <Switch 
            checked={emailUpdates} 
            onCheckedChange={setEmailUpdates} 
          />
        </div>

        <div className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-text-primary">Distance Unit</h3>
            <p className="text-xs text-text-muted mt-0.5">Used for routing and stats</p>
          </div>
          <div className="flex bg-bg-tertiary rounded-lg p-1 border border-border-active">
            <button 
              onClick={() => setUnit("km")}
              className={`px-4 py-1 text-xs font-medium rounded-md transition-colors ${unit === "km" ? "bg-bg-primary text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
            >
              km
            </button>
            <button 
              onClick={() => setUnit("miles")}
              className={`px-4 py-1 text-xs font-medium rounded-md transition-colors ${unit === "miles" ? "bg-bg-primary text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
            >
              miles
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
