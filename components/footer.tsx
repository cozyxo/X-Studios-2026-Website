import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary">
                <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="text-xl font-bold">
                <span className="text-primary">X</span>
                <span className="text-foreground">STUDIOS</span>
              </span>
            </Link>
            <p className="text-xs text-muted-foreground mb-2">
              Powered by{" "}
              <span className="inline-flex items-center gap-1">
                <span className="text-foreground">†</span> tebex
              </span>
            </p>
            <p className="text-sm text-muted-foreground">
              The most powerful resources on the platform for your FiveM server.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">Pages</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-foreground transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/gift-cards" className="hover:text-foreground transition-colors">
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors">
                  Docs
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-foreground transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/terms" className="hover:text-foreground transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/impressum" className="hover:text-foreground transition-colors">
                  Tebex Impressum
                </Link>
              </li>
              <li>
                <Link href="/tebex-terms" className="hover:text-foreground transition-colors">
                  Tebex Terms
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-foreground transition-colors">
                  Tebex Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">Social</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  Discord
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  Cfx.re
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  YouTube
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  Twitter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-xs text-muted-foreground">
          <p className="mb-2">
            Copyright © {new Date().getFullYear()} X Studios. Not affiliated with or endorsed by Rockstar North,
            Take-Two Interactive or other rights holders. FiveM is a copyright and registered trademark of Take-Two
            Interactive Software, Inc.
          </p>
          <p>
            Our checkout process is owned & operated by Tebex Limited, who handle product fulfillment, billing support
            and refunds.
          </p>
        </div>
      </div>
    </footer>
  )
}
