import * as React from "react"
import { motion } from "motion/react"

export function TraveloopLogo({ className, iconClassName, showText = true }: { className?: string, iconClassName?: string, showText?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${className || ""}`}>
      <motion.svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={iconClassName}
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22"
          stroke="var(--color-accent-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M22 12C22 7.74 19.34 4.09 15.63 2.72"
          stroke="var(--color-accent-ai)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M12 12L22 12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 8L22 12L18 16"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
      {showText && (
        <span className="text-text-primary text-[20px] font-semibold tracking-tight">
          Traveloop
        </span>
      )}
    </div>
  )
}
