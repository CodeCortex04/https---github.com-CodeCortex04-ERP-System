import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const GlassCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <Card
    ref={ref}
    className={cn(
      "rounded-2xl border border-white/30 bg-white/20 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-white/40 hover:bg-white/30",
      "dark:border-white/10 dark:bg-black/10 dark:hover:border-white/20 dark:hover:bg-black/20",
      className
    )}
    {...props}
  />
))
GlassCard.displayName = "GlassCard"

export { GlassCard, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
