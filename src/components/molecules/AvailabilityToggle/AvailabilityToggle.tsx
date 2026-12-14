"use client";

import { motion } from "framer-motion";
import { Check, X, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/animations";
import type { AvailabilityStatus } from "@/types";

interface AvailabilityToggleProps {
  value?: AvailabilityStatus | null;
  onChange: (status: AvailabilityStatus) => void;
  disabled?: boolean;
  /** Show the text labels on small screens too (default: icons only below `sm`). */
  showLabels?: boolean;
}

const options: { status: AvailabilityStatus; label: string; icon: typeof Check; activeClass: string }[] = [
  {
    status: "available",
    label: "Beschikbaar",
    icon: Check,
    activeClass: "bg-success/10 text-success border-success",
  },
  {
    status: "unavailable",
    label: "Afwezig",
    icon: X,
    activeClass: "bg-danger/10 text-danger border-danger",
  },
  {
    status: "maybe",
    label: "Misschien",
    icon: HelpCircle,
    activeClass: "bg-warning/10 text-warning border-warning",
  },
];

export function AvailabilityToggle({ value, onChange, disabled, showLabels }: AvailabilityToggleProps) {
  return (
    <div className="flex gap-2">
      {options.map((option) => {
        const isActive = value === option.status;
        const Icon = option.icon;

        return (
          <motion.button
            key={option.status}
            type="button"
            onClick={() => onChange(option.status)}
            disabled={disabled}
            aria-pressed={isActive}
            aria-label={option.label}
            whileTap={{ scale: 0.95 }}
            animate={isActive ? { scale: [1, 1.05, 1] } : {}}
            transition={isActive ? { scale: { duration: 0.3, ease: "easeInOut" } } : spring.snappy}
            className={cn(
              "flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
              // With labels on a phone, put the icon above the label so three buttons fit side by side.
              showLabels && "flex-col gap-0.5 px-1 text-xs sm:flex-row sm:gap-1.5 sm:px-3 sm:text-sm",
              isActive
                ? option.activeClass
                : "border-border text-muted-foreground hover:bg-accent/50",
              disabled && "cursor-not-allowed opacity-50"
            )}
          >
            <Icon className="size-4" />
            <span className={showLabels ? undefined : "hidden sm:inline"}>{option.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
