"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  ChevronLeft,
  ChevronRight,
  Home,
  ShoppingCart,
  Gift,
  Clock,
  Shield,
  CheckCircle,
  ExternalLink,
  Play,
  Infinity,
  Server,
  Package,
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getProductBySlug } from "@/lib/products"

export default function ProductPage() {
  const params = useParams()
  const slug = params.slug as string
  const product = getProductBySlug(slug)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6 animate-fade-in-down">
          <Link href="/" className="hover:text-foreground transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-foreground transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-primary">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="animate-fade-in-left">
            {/* Main Image */}
            <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card mb-4">
              <img
                src={product.images[currentImageIndex] || "/placeholder.svg"}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              {product.images.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  className={`relative aspect-video w-20 overflow-hidden rounded-lg border-2 transition-all ${
                    currentImageIndex === index ? "border-primary" : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <img src={image || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
              {/* Video thumbnail placeholder */}
              <button className="relative aspect-video w-20 overflow-hidden rounded-lg border-2 border-border hover:border-primary/50 bg-card flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600/20" />
                <Play className="h-6 w-6 text-red-500" fill="currentColor" />
              </button>
            </div>
          </div>

          <div className="animate-fade-in-right">
            {/* Framework Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {product.frameworks.map((framework) => (
                <Badge key={framework} variant="outline" className="border-border bg-card text-muted-foreground">
                  <CheckCircle className="mr-1 h-3 w-3 text-primary" />
                  {framework}
                </Badge>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-foreground mb-4">{product.name}</h1>

            {/* Description */}
            <p className="text-muted-foreground mb-6">{product.fullDescription}</p>

            {/* Price */}
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-1">Price</p>
              <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)} USD</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-6">
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-12">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Basket
              </Button>
              <Button variant="outline" className="flex-1 border-border bg-card hover:bg-muted h-12">
                <Gift className="mr-2 h-5 w-5" />
                Gift
              </Button>
            </div>

            {/* Guarantee Info */}
            <div className="space-y-2 mb-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>7 day money-back guarantee</span>
                <Badge variant="outline" className="text-xs border-primary/50 text-primary">
                  T&Cs
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>Protected by Cfx.re asset escrow</span>
              </div>
            </div>

            {/* Features Section */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">Features</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {product.features.map((feature, index) => (
                  <Card key={index} className="border-border bg-card">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Package className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-foreground text-sm">{feature.title}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Requirements Section */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">Requirements</h2>
              <div className="flex flex-wrap gap-2">
                {product.requirements.map((req, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="border-border bg-card text-muted-foreground py-2 px-3"
                  >
                    {req.type === "infinity" && <Infinity className="mr-1.5 h-3.5 w-3.5 text-purple-500" />}
                    {req.type === "server" && <Server className="mr-1.5 h-3.5 w-3.5 text-red-500" />}
                    {req.type === "library" && <CheckCircle className="mr-1.5 h-3.5 w-3.5 text-primary" />}
                    {req.name}
                    {req.link && <ExternalLink className="ml-1.5 h-3 w-3" />}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Resource Analytics */}
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">Resource Analytics</h2>
              <div className="flex gap-8">
                <div>
                  <p className="text-5xl font-bold text-primary">{product.analytics.purchases.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Purchases</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-primary">{product.analytics.rating}</p>
                  <p className="text-sm text-muted-foreground">Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
