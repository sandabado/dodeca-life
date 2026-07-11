import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-none border border-mercury bg-steel px-3 py-2 font-mono text-base text-bone transition-colors outline-none placeholder:text-ghost/40 focus-visible:border-plasma focus-visible:ring-0 disabled:cursor-not-allowed disabled:bg-ash disabled:opacity-50 aria-invalid:border-ember aria-invalid:ring-0 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
