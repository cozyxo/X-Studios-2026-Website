"use client"

import { useState, useEffect } from "react"
import { Gift, Clock } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export default function ChristmasPage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 10, minutes: 19, seconds: 37 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
        }
        if (minutes < 0) {
          minutes = 59
          hours--
        }
        if (hours < 0) {
          hours = 23
          minutes = 59
          seconds = 59
        }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Christmas lights decoration at top */}
      <div className="absolute top-0 left-0 right-0 h-2 flex">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-full animate-pulse"
            style={{
              backgroundColor: ["#ff0000", "#00ff00", "#ffff00", "#ff00ff", "#00ffff", "#ff8800"][i % 6],
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      {/* Floating snowflakes/dots */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <Header />
      <main className="container mx-auto px-4 py-16 relative z-10">
        <div className="text-center mb-12 animate-fade-in-up">
          <Badge variant="outline" className="mb-4 border-primary/50 bg-primary/10 text-primary">
            <span className="mr-2">*</span>
            Christmas Event 2025
            <span className="ml-2">*</span>
          </Badge>
          <h1 className="mb-4 text-5xl font-bold">
            <span className="text-primary">Christmas</span> <span className="text-red-500">Gift Crates</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Open a gift crate every day from December 1-25 and claim exclusive discount codes. Don't miss a day!
          </p>
        </div>

        <div className="flex justify-center mb-16 animate-fade-in-up delay-200">
          <div className="inline-flex items-center gap-3 bg-card border border-border rounded-full px-6 py-3">
            <Clock className="h-5 w-5 text-muted-foreground" />
            <span className="text-muted-foreground">Next reward in</span>
            <div className="flex items-center gap-1 font-mono">
              <span className="text-2xl font-bold text-foreground">{String(timeLeft.hours).padStart(2, "0")}</span>
              <span className="text-muted-foreground text-sm">h</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-2xl font-bold text-foreground">{String(timeLeft.minutes).padStart(2, "0")}</span>
              <span className="text-muted-foreground text-sm">m</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-2xl font-bold text-foreground">{String(timeLeft.seconds).padStart(2, "0")}</span>
              <span className="text-muted-foreground text-sm">s</span>
            </div>
          </div>
        </div>

        <div className="max-w-md mx-auto text-center animate-scale-in delay-300">
          <div className="mb-6">
            <Gift className="h-16 w-16 text-muted-foreground mx-auto mb-4" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">Join Discord to Claim Rewards</h2>
          <p className="text-muted-foreground mb-6">
            You need to join our Discord server to claim your daily Christmas rewards.
          </p>
          <Button variant="outline" className="border-border bg-card hover:bg-card/80">
            <DiscordIcon className="mr-2 h-4 w-4" />
            Join Discord
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
