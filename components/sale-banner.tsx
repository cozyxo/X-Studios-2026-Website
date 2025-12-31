"use client"

import { Gift, Sparkles } from "lucide-react"

export function SaleBanner() {
  const content = (
    <>
      <span className="inline-flex items-center gap-2 mx-8">
        <Sparkles className="h-4 w-4 text-primary" />
        <span className="font-bold text-primary">CHRISTMAS</span>
        <span className="font-bold text-red-500">50% OFF</span>
        <span className="font-bold text-foreground">SALE</span>
        <Gift className="h-4 w-4 text-red-500" />
      </span>
      <span className="inline-flex items-center gap-2 mx-8">
        <span className="text-muted-foreground">LIMITED TIME OFFER</span>
        <span className="text-primary">•</span>
        <span className="text-muted-foreground">USE CODE:</span>
        <span className="font-mono font-bold text-primary bg-primary/20 px-2 py-0.5 rounded">XMAS50</span>
      </span>
    </>
  )

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-card via-background to-card border-b border-border">
      {/* Shimmer effect overlay */}
      <div className="absolute inset-0 animate-shimmer pointer-events-none" />

      {/* Glow effects */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-red-500/10 to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-primary/10 to-transparent" />

      <div className="py-2.5 flex whitespace-nowrap">
        <div className="animate-marquee flex items-center">
          {content}
          {content}
          {content}
          {content}
          {content}
          {content}
        </div>
        <div className="animate-marquee flex items-center" aria-hidden="true">
          {content}
          {content}
          {content}
          {content}
          {content}
          {content}
        </div>
      </div>
    </div>
  )
}
