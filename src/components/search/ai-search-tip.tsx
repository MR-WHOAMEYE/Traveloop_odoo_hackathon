import { Sparkles } from "lucide-react";

export function AiSearchTip() {
  return (
    <div className="flex items-center gap-3 p-4 bg-accent-ai/5 border border-accent-ai/10 rounded-xl my-4">
      <div className="p-2 rounded-full bg-accent-ai/20 text-accent-ai">
        <Sparkles className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Try natural language</p>
        <p className="text-sm text-text-primary mt-0.5">"Romantic dinner under $50 with a view"</p>
      </div>
    </div>
  );
}
