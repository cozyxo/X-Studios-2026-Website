"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, CheckCircle, ShoppingCart } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { products } from "@/lib/products"

const categories = ["All", "Core", "Civilian", "Essentials", "Extras"]

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-10 text-center animate-fade-in-up">
          <Badge variant="outline" className="mb-4 border-border bg-card text-muted-foreground">
            Premium FiveM Collection
          </Badge>
          <h1 className="mb-3 flex items-center justify-center gap-3 text-4xl font-bold">
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-primary">
              <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="text-foreground">All Products</span>
          </h1>
          <p className="text-muted-foreground">Premium, optimized scripts built for immersion and performance.</p>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-2 animate-fade-in-up delay-100">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              className={
                activeCategory === category
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-border bg-transparent text-muted-foreground hover:bg-card hover:text-foreground"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="mb-8 relative animate-fade-in-up delay-200">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for a product by name..."
            className="w-full bg-card border-border pl-10 text-foreground placeholder:text-muted-foreground"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <Link
              href={`/product/${product.slug}`}
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${300 + index * 80}ms` }}
            >
              <div className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {product.isNew && (
                    <Badge className="absolute right-3 top-3 bg-primary text-primary-foreground">NEW</Badge>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{product.name}</h3>
                  <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {product.frameworks.map((framework) => (
                      <div
                        key={framework}
                        className="flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                      >
                        <CheckCircle className="h-3 w-3 text-primary" />
                        {framework}
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <span className="text-lg font-bold text-primary">${product.price.toFixed(2)} USD</span>
                  </div>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    View Product
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
