import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-none border border-mercury bg-steel px-3 py-1 font-mono text-base text-bone transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-ghost/40 focus-visible:border-plasma focus-visible:ring-0 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-ash disabled:opacity-50 aria-invalid:border-ember aria-invalid:ring-0 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
