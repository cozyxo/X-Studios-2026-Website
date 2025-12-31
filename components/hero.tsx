"use client"

import { Sparkles, Box, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute right-1/4 top-1/4 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="container relative mx-auto px-4 text-center">
        <div className="mx-auto mb-8 flex justify-center animate-scale-in">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-b from-primary/20 to-transparent blur-2xl" />
            <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-primary/30 md:h-64 md:w-64">
              <img
                src="/fivem-characters-police-civilian-dark-gaming.jpg"
                alt="FiveM Characters"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 animate-fade-in-up delay-100">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm text-muted-foreground">Get instant access to everything!</span>
          <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
            Over 10+ Resources
          </span>
        </div>

        <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl animate-fade-in-up delay-200">
          <span className="block">Unmatched Scripts.</span>
          <span className="block text-primary">Unmatched Experience.</span>
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground animate-fade-in-up delay-300">
          X Studios delivers premium FiveM resources built for performance and polish.{" "}
          <span className="text-primary">Innovative scripts</span> crafted to enhance gameplay, boost server quality,
          and bring a refined experience to every player.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-up delay-400">
          <Link href="/products">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Box className="mr-2 h-5 w-5" />
              Explore Products
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="border-border hover:bg-card bg-transparent">
            <Headphones className="mr-2 h-5 w-5" />
            Get Support
          </Button>
        </div>
      </div>
    </section>
  )
}
