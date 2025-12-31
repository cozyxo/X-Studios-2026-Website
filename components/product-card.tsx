import { CheckCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Product {
  id: number
  name: string
  description: string
  image: string
  frameworks: string[]
  isNew: boolean
  price: number
  category: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.isNew && <Badge className="absolute right-3 top-3 bg-primary text-primary-foreground">NEW</Badge>}
      </div>
      <CardContent className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-foreground">{product.name}</h3>
        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">{product.description}</p>
        <div className="flex flex-wrap gap-2">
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
      </CardContent>
    </Card>
  )
}
