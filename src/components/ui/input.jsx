import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({
  className,
  type,
  ...props
}) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        // Default heights and style definitions
        "h-9 w-full min-w-0 rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm transition-all outline-none shadow-xs",
        "placeholder:text-zinc-400",
        // Modern focus ring behavior using our theme color variables
        "focus-visible:border-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-950/10",
        // Disabled states
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        // Error validation overrides
        "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
        className
      )}
      {...props} />
  );
}

export { Input }