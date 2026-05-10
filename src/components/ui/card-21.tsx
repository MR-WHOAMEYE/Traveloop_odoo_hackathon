import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

export interface DestinationCardProps {
  imageUrl: string;
  location: string;
  flag?: string;
  stats: string;
  href?: string;
  onClick?: () => void;
  themeColor: string; // e.g. "150 50% 25%"
  className?: string;
}

export function DestinationCard({
  imageUrl,
  location,
  flag,
  stats,
  href,
  onClick,
  themeColor,
  className,
}: DestinationCardProps) {
  const content = (
    <>
      <div 
        className="absolute inset-0 rounded-2xl transition-shadow duration-500 group-hover:shadow-[0_0_60px_-15px_hsl(var(--theme-color)_/_0.4)] pointer-events-none z-0"
      />
      
      <div className="absolute inset-0 overflow-hidden rounded-2xl z-10">
        <img
          src={imageUrl}
          alt={location}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>

      <div 
        className="absolute inset-0 transition-opacity duration-500 pointer-events-none rounded-2xl bg-black/20 group-hover:bg-transparent z-20"
      />
      
      <div 
        className="absolute inset-0 transition-opacity duration-500 pointer-events-none rounded-2xl z-30"
        style={{
          background: `linear-gradient(to top, hsl(var(--theme-color) / 0.95) 0%, hsl(var(--theme-color) / 0.4) 50%, transparent 100%)`
        }}
      />

      <div className="absolute inset-0 p-6 flex flex-col justify-end z-40">
        <div className="flex items-center gap-2 mb-1">
          {flag && <span className="text-2xl drop-shadow-md">{flag}</span>}
          <h3 className="text-2xl font-bold text-white tracking-tight drop-shadow-md">{location}</h3>
        </div>
        
        <p className="text-white/90 text-sm font-medium mb-4 drop-shadow-md">{stats}</p>
        
        <div className="flex items-center gap-2 text-white font-semibold text-sm">
          <span>Explore Now</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </>
  );

  const wrapperClass = cn(
    "group block w-full h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-primary transition-all duration-300 hover:scale-105 relative cursor-pointer",
    className
  );
  
  const style = { "--theme-color": themeColor } as React.CSSProperties;

  if (href) {
    return (
      <Link to={href} onClick={onClick} className={wrapperClass} style={style}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={wrapperClass} style={{ ...style, textAlign: 'left' }}>
      {content}
    </button>
  );
}
