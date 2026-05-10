import * as React from "react";
import { ImagePlus, X } from "lucide-react";
import { cn } from "@/src/lib/utils";

export function ImageUploader({
  image,
  onChange,
}: {
  image: string | null;
  onChange: (fileUrl: string | null) => void;
}) {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Fake upload for preview
      const url = URL.createObjectURL(e.dataTransfer.files[0]);
      onChange(url);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-primary">Cover Photo (Optional)</label>
      
      {!image ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => {
            // In a real app we'd open a file picker
            onChange("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&fit=crop");
          }}
          className={cn(
            "w-full h-[160px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors group",
            isDragging
              ? "border-accent-primary bg-accent-primary/10"
              : "border-border-subtle bg-bg-tertiary/50 hover:border-accent-primary hover:bg-bg-tertiary"
          )}
        >
          <ImagePlus className={cn("w-8 h-8", isDragging ? "text-accent-primary" : "text-text-muted group-hover:text-accent-primary")} />
          <p className="text-sm text-text-secondary font-medium">Drag & drop or click to upload</p>
          <p className="text-xs text-text-muted">JPG, PNG up to 5MB</p>
        </div>
      ) : (
        <div className="w-full h-[160px] rounded-xl relative overflow-hidden group">
          <img src={image} alt="Cover" className="w-full h-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onChange(null);
            }}
            className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-accent-danger text-white flex items-center justify-center shadow-md hover:bg-accent-danger/90 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
