export interface Product {
  id: number
  name: string
  slug: string
  description: string
  fullDescription: string
  image: string
  images: string[]
  frameworks: string[]
  isNew: boolean
  price: number
  originalPrice?: number
  category: string
  features: { title: string; description: string }[]
  requirements: { name: string; type: "infinity" | "server" | "library"; link?: string }[]
  analytics: { purchases: number; rating: number }
}

export const products: Product[] = [
  {
    id: 7168940,
    name: "Non Branded Female Clothing Pack",
    slug: "non-branded-female-clothing-pack",
    description:
      "A comprehensive collection of high-quality, non-branded female clothing for FiveM, featuring modern styles and optimized textures.",
    fullDescription:
      "Upgrade your server's wardrobe with our Non Branded Female Clothing Pack. This collection includes a wide variety of modern, stylish, and fully optimized clothing items designed specifically for female characters in FiveM.",
    image: "/3d-geometric-shape-teal-glow-dark-background.jpg",
    images: ["/3d-geometric-shape-teal-glow-dark-background.jpg"],
    frameworks: ["FiveM", "QBCore", "ESX"],
    isNew: false,
    price: 34.99,
    category: "Clothing",
    features: [
      {
        title: "High Quality Textures",
        description: "Professionally designed textures for a realistic and premium look.",
      },
      { title: "Fully Optimized", description: "Low poly models and optimized textures for best performance." },
      { title: "Wide Variety", description: "Includes tops, bottoms, shoes, and accessories." },
      { title: "Easy Installation", description: "Ready to drag and drop into your FiveM server." },
    ],
    requirements: [
      { name: "FiveM Server", type: "server" },
    ],
    analytics: { purchases: 1250, rating: 48 },
  },
  {
    id: 7168941,
    name: "Non Branded Male Clothing Pack",
    slug: "non-branded-male-clothing-pack",
    description:
      "A premium selection of non-branded male clothing items for FiveM, optimized for performance and style.",
    fullDescription:
      "Enhance your player's appearance with our Non Branded Male Clothing Pack. This pack features a curated selection of modern male clothing items, all non-branded and perfectly optimized for any FiveM server environment.",
    image: "/fivem-characters-police-civilian-dark-gaming.jpg",
    images: ["/fivem-characters-police-civilian-dark-gaming.jpg"],
    frameworks: ["FiveM", "QBCore", "ESX"],
    isNew: true,
    price: 19.99,
    category: "Clothing",
    features: [
      { title: "Modern Styles", description: "Keep your characters looking sharp with contemporary designs." },
      { title: "Performance Ready", description: "Carefully optimized to ensure zero impact on server FPS." },
      { title: "Non-Branded", description: "Perfect for lore-friendly or realism-focused servers." },
      { title: "Regular Updates", description: "Frequent additions to the collection based on community feedback." },
    ],
    requirements: [
      { name: "FiveM Server", type: "server" },
    ],
    analytics: { purchases: 980, rating: 45 },
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id)
}
