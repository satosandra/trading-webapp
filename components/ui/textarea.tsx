import * as React from "react"

import { cn } from "@/lib/utils"

export type TextareaProps =
    React.TextareaHTMLAttributes<HTMLTextAreaElement>

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-[20px] border border-[#E8E8E8] bg-background px-3.5 py-3 text-sm font-medium text-foreground ring-offset-background placeholder:text-[#284473] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#122536] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }