"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.077.077 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

const pricingPlans = [
  {
    name: "MALE CLOTHING PACK",
    priceLifetime: "$59.90",
    priceNoUpdates: "$29.90",
    type: "Escrow package",
    description: "Complete male clothing collection with high-quality textures and models for your FiveM server.",
    features: [
      "500+ Clothing Items",
      "HD Textures",
      "Easy Installation",
      "Full Documentation",
      "Optimized Performance",
    ],
    popular: false,
  },
  {
    name: "FEMALE CLOTHING PACK",
    priceLifetime: "$59.90",
    priceNoUpdates: "$29.90",
    type: "Escrow package",
    description: "Complete female clothing collection with high-quality textures and models for your FiveM server.",
    features: [
      "500+ Clothing Items",
      "HD Textures",
      "Easy Installation",
      "Full Documentation",
      "Optimized Performance",
    ],
    popular: false,
  },
  {
    name: "MALE & FEMALE BUNDLE",
    priceLifetime: "$99.90",
    priceNoUpdates: "$49.90",
    type: "Bundle package",
    description: "Get both clothing packs at a discounted price. The complete collection for your FiveM server.",
    features: [
      "1000+ Clothing Items",
      "Both Male & Female Packs",
      "HD Textures",
      "Easy Installation",
      "Full Documentation",
      "Optimized Performance",
      "Save $19.90",
    ],
    popular: true,
  },
]

export default function PricingPage() {
  const [lifetimeUpdates, setLifetimeUpdates] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="mb-16 text-center animate-fade-in-up">
          <Badge variant="outline" className="mb-4 border-primary/50 bg-primary/10 text-primary">
            PRICING
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Price List</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We offer multiple package options to fit your needs. Below, you'll find the pricing details for all our
            packages.
          </p>
        </div>

        <div className="flex justify-center mb-12 animate-fade-in-up delay-100">
          <div className="inline-flex items-center gap-4 bg-card border border-border rounded-full px-6 py-3">
            <span
              className={`text-sm font-medium transition-colors ${!lifetimeUpdates ? "text-primary" : "text-muted-foreground"}`}
            >
              No Updates
            </span>
            <Switch
              checked={lifetimeUpdates}
              onCheckedChange={setLifetimeUpdates}
              className="data-[state=checked]:bg-primary"
            />
            <div className="flex items-center gap-2">
              <span
                className={`text-sm font-medium transition-colors ${lifetimeUpdates ? "text-primary" : "text-muted-foreground"}`}
              >
                Lifetime Updates
              </span>
              <span className="text-xs text-primary font-medium">Recommended</span>
            </div>
          </div>
        </div>

        {/* Decorative Image */}
        <div className="flex justify-center mb-12 animate-fade-in-up delay-150">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <img
              src="/3d-geometric-shape-teal-glow-dark-background.jpg"
              alt="Decorative"
              className="relative h-48 w-auto object-contain"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mb-16">
          {pricingPlans.map((plan, index) => (
            <div key={plan.name} className="animate-fade-in-up" style={{ animationDelay: `${200 + index * 100}ms` }}>
              <Card
                className={`relative h-full border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 ${
                  plan.popular ? "border-primary ring-1 ring-primary/50" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-3">MOST POPULAR</Badge>
                  </div>
                )}
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-foreground mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-3xl font-bold text-primary transition-all">
                        {lifetimeUpdates ? plan.priceLifetime : plan.priceNoUpdates}
                      </span>
                      <span className="text-sm text-muted-foreground">/ {plan.type}</span>
                    </div>
                    <Badge variant="outline" className="mt-2 text-xs border-primary/30 text-primary">
                      {lifetimeUpdates ? "Lifetime Updates" : "No Updates"}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-3">{plan.description}</p>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3 text-sm">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                    {lifetimeUpdates && (
                      <li className="flex items-center gap-3 text-sm">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-primary font-medium">Lifetime Updates Included</span>
                      </li>
                    )}
                  </ul>

                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-muted text-foreground hover:bg-muted/80 border border-border"
                    }`}
                  >
                    <DiscordIcon className="mr-2 h-4 w-4" />
                    Join Discord
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Corporate Solution CTA */}
        <div className="text-center animate-fade-in-up delay-700">
          <p className="text-muted-foreground">
            Looking for a custom bundle?{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              Contact us.
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
