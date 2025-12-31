"use client"

import { Download, ShieldCheck, Settings } from "lucide-react"

const features = [
  {
    icon: Download,
    title: "Instant Download",
    description: "Get immediate access to your purchases with our automated delivery system.",
  },
  {
    icon: ShieldCheck,
    title: "High Quality & Secure",
    description: "All scripts are thoroughly tested, optimized, and regularly updated.",
  },
  {
    icon: Settings,
    title: "Easy Setup",
    description: "Comprehensive documentation and support to get you started quickly.",
  },
]

export function Features() {
  return (
    <section className="border-y border-border bg-card/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`flex items-start gap-4 animate-fade-in-up delay-${(index + 1) * 100}`}
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
