import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: "blue" | "purple";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
  className?: string;
  customSize?: boolean;
}

export function GlowCard({
  children,
  className,
  glowColor = "purple",
  size = "md",
  ...props
}: GlowCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || isFocused) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setIsFocused(true);
    setOpacity(1);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setOpacity(0);
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  const colorMap = {
    blue: "rgba(56, 189, 248, 0.15)", // accent-primary
    purple: "rgba(167, 139, 250, 0.15)", // accent-ai
  };

  const paddingMap = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border-subtle bg-bg-primary/50 backdrop-blur-sm",
        paddingMap[size],
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${colorMap[glowColor]}, transparent 40%)`,
        }}
      />
      {children}
    </div>
  );
}
