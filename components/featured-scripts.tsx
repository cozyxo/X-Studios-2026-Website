"use client"

import { useState } from "react"
import { Sparkles } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"

const categories = ["Newest", "Essentials", "Civilian", "Core", "Extras"]

const products = [
  {
    id: 1,
    name: "X - Garage",
    description: "Replace the default FiveM garage system with X Garage, a sleek, modern vehicle management solution.",
    image: "/car-garage-vehicle-management-dark-ui.jpg",
    frameworks: ["QBCore", "ESX", "QBox"],
    isNew: true,
    price: 24.99,
    category: "Newest",
  },
  {
    id: 2,
    name: "X - XMAS",
    description:
      "Replace the standard holiday experience with X XMAS, a fully featured Christmas event system designed to bring festive immersion.",
    image: "/christmas-winter-snow-holiday-event-dark.jpg",
    frameworks: ["QBCore", "ESX", "QBox"],
    isNew: true,
    price: 19.99,
    category: "Newest",
  },
  {
    id: 3,
    name: "X - Fishing",
    description:
      "Replace the default FiveM fishing experience with X Fishing, a fully modernized, progression-based fishing system built for immersion, balance, and long-term gameplay.",
    image: "/fishing-rod-ocean-lake-water-sport-dark.jpg",
    frameworks: ["QBCore", "ESX", "QBox"],
    isNew: true,
    price: 14.99,
    category: "Newest",
  },
  {
    id: 4,
    name: "X - Housing",
    description:
      "A complete property management system with interior customization, storage, and key sharing capabilities.",
    image: "/house-interior-living-room-modern-dark.jpg",
    frameworks: ["QBCore", "ESX"],
    isNew: false,
    price: 29.99,
    category: "Essentials",
  },
  {
    id: 5,
    name: "X - Jobs",
    description: "Comprehensive job system featuring multiple professions, progression, and realistic work mechanics.",
    image: "/work-office-jobs-professional-dark.jpg",
    frameworks: ["QBCore", "ESX", "QBox"],
    isNew: false,
    price: 34.99,
    category: "Core",
  },
  {
    id: 6,
    name: "X - Phone",
    description: "Feature-rich smartphone system with apps, messaging, and social media integration.",
    image: "/smartphone-phone-apps-mobile-dark.jpg",
    frameworks: ["QBCore", "ESX"],
    isNew: false,
    price: 39.99,
    category: "Essentials",
  },
]

export function FeaturedScripts() {
  const [activeCategory, setActiveCategory] = useState("Newest")

  const filteredProducts = products.filter((product) =>
    activeCategory === "Newest" ? product.isNew : product.category === activeCategory,
  )

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center animate-fade-in-up">
          <h2 className="mb-2 flex items-center justify-center gap-2 text-3xl font-bold text-foreground md:text-4xl">
            <Sparkles className="h-6 w-6 text-primary" />
            Featured Scripts
          </h2>
          <p className="text-muted-foreground">Browse some of our most popular resources</p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2 animate-fade-in-up delay-100">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-border hover:bg-card"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${200 + index * 100}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
