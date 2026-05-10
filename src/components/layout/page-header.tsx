import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/src/components/ui/button";

interface PageHeaderProps {
  title: string;
  showSaveDraft?: boolean;
}

export function PageHeader({ title, showSaveDraft }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 h-16 w-full bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle transition-colors">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="md:px-3 px-2 text-text-secondary hover:text-text-primary -ml-2"
          >
            <ChevronLeft className="w-5 h-5 md:mr-1" />
            <span className="hidden md:inline">Back</span>
          </Button>
        </div>
        
        <div className="flex-1 text-center">
          <h1 className="text-lg font-semibold text-text-primary tracking-tight">
            {title}
          </h1>
        </div>

        <div className="flex items-center justify-end flex-1">
          {showSaveDraft && (
            <Button variant="ghost" size="sm" className="hidden md:flex text-text-muted hover:text-text-secondary">
              Save as Draft
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
