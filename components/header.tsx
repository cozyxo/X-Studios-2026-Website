"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SaleBanner } from "@/components/sale-banner"

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="sticky top-0 z-50 w-full bg-background animate-fade-in-down">
      <SaleBanner />

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-primary/30 blur-sm" />

      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center">
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-primary">
              <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">
            <span className="text-primary">X</span>
            <span className="text-foreground">STUDIOS</span>
          </span>
        </Link>

        <nav className="hidden items-center lg:flex">
          <div className="flex items-center gap-1 rounded-full bg-[#0d1512] px-2 py-1.5 border border-border/50">
            <Link
              href="/"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive("/") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              Home
            </Link>
            <Link
              href="/products"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors flex items-center gap-1.5 ${
                isActive("/products") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              Products
              <Flame className="h-4 w-4 text-primary fill-primary" />
            </Link>
            <Link
              href="/christmas"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive("/christmas") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              XMAS Calendar
            </Link>
            <Link
              href="/gift-cards"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive("/gift-cards") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              Pricing
            </Link>
            <Link
              href="/docs"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive("/docs") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              Docs
            </Link>
            <Link
              href="/support"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive("/support") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              Support
            </Link>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger className="hidden items-center gap-1.5 rounded-full bg-[#0d1512] border border-border/50 px-4 py-2 text-sm font-medium text-foreground hover:bg-[#142320] transition-colors lg:flex">
              USD <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>USD</DropdownMenuItem>
              <DropdownMenuItem>EUR</DropdownMenuItem>
              <DropdownMenuItem>GBP</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="hidden lg:flex bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 font-medium">
            <DiscordIcon className="mr-2 h-4 w-4" />
            Discord
          </Button>

          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container mx-auto flex flex-col gap-2 px-4 py-4">
            <Link
              href="/"
              className={`rounded-lg px-4 py-2 text-sm font-medium ${isActive("/") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              Home
            </Link>
            <Link
              href="/products"
              className={`rounded-lg px-4 py-2 text-sm flex items-center gap-1.5 ${isActive("/products") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              Products
              <Flame className="h-4 w-4 text-primary fill-primary" />
            </Link>
            <Link
              href="/christmas"
              className={`rounded-lg px-4 py-2 text-sm ${isActive("/christmas") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              XMAS Calendar
            </Link>
            <Link
              href="/gift-cards"
              className={`rounded-lg px-4 py-2 text-sm ${isActive("/gift-cards") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              Pricing
            </Link>
            <Link href="/docs" className={`rounded-lg px-4 py-2 text-sm ${isActive("/docs") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"}`}>
              Docs
            </Link>
            <Link href="/support" className={`rounded-lg px-4 py-2 text-sm ${isActive("/support") ? "bg-[#142320] text-primary" : "text-muted-foreground hover:text-primary"}`}>
              Support
            </Link>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full mt-2">
              <DiscordIcon className="mr-2 h-4 w-4" />
              Discord
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
