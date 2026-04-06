import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "../../lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, loading, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    const variants = {
      primary: "bg-accent-primary text-text-inverse hover:bg-accent-secondary shadow-md hover:shadow-lg active:scale-95",
      secondary: "bg-bg-surface border border-border-primary text-text-primary hover:bg-bg-card-hover hover:border-accent-primary/30 active:scale-95",
      outline: "bg-transparent border border-accent-primary text-accent-primary hover:bg-accent-soft active:scale-95",
      ghost: "bg-transparent text-text-secondary hover:bg-bg-card-hover hover:text-text-primary active:scale-95",
      danger: "bg-danger text-white hover:opacity-90 shadow-md hover:shadow-lg active:scale-95",
    }

    const sizes = {
      sm: "h-[36px] px-4 text-xs font-bold uppercase tracking-wider",
      md: "h-[44px] px-6 text-sm font-bold",
      lg: "h-[52px] px-8 text-base font-bold",
    }

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center rounded-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading && (
          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {props.children}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button }
