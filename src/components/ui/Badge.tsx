import React from "react";
import { cn } from "../../lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent'
  variant?: 'solid' | 'soft' | 'outline'
}

function Badge({ className, tone = 'neutral', variant = 'soft', ...props }: BadgeProps) {
  const tones = {
    neutral: {
      solid: "bg-neutral-muted text-white",
      soft: "bg-neutral-muted/10 text-text-muted",
      outline: "border border-border-primary text-text-muted",
    },
    success: {
      solid: "bg-success text-white",
      soft: "bg-success/10 text-success",
      outline: "border border-success text-success",
    },
    warning: {
      solid: "bg-warning text-white",
      soft: "bg-warning/10 text-warning",
      outline: "border border-warning text-warning",
    },
    danger: {
      solid: "bg-danger text-white",
      soft: "bg-danger/10 text-danger",
      outline: "border border-danger text-danger",
    },
    info: {
      solid: "bg-info text-white",
      soft: "bg-info/10 text-info",
      outline: "border border-info text-info",
    },
    accent: {
      solid: "bg-accent-primary text-text-inverse",
      soft: "bg-accent-soft text-accent-primary",
      outline: "border border-accent-primary text-accent-primary",
    }
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        tones[tone][variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
