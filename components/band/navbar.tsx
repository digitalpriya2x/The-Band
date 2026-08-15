"use client"

import { useState } from "react"
import { Bird, ChevronDown, Menu, Search, X } from "lucide-react"

const links = [
  { label: "Home", href: "#home" },
  { label: "Band", href: "#band" },
  { label: "Tour", href: "#tour" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-foreground text-background">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <a href="#home" className="flex items-center gap-2" aria-label="The Band home">
          <Bird className="size-6 text-background" />
        </a>

        <div className="hidden items-center md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-4 text-sm transition-colors hover:bg-background hover:text-foreground"
            >
              {link.label}
            </a>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button className="flex items-center gap-1 px-4 py-4 text-sm transition-colors hover:bg-background hover:text-foreground">
              More <ChevronDown className="size-4" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full w-40 bg-background py-1 text-foreground shadow-lg">
                {["Merchandise", "Extras", "Media"].map((item) => (
                  <a
                    key={item}
                    href="#band"
                    className="block px-4 py-2 text-sm transition-colors hover:bg-muted"
                  >
                    {item}
                  </a>
                ))}
              </div>
            )}
          </div>

          <button
            className="px-4 py-4 transition-colors hover:bg-background hover:text-foreground"
            aria-label="Search"
          >
            <Search className="size-4" />
          </button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-background/15 md:hidden">
          {[...links, { label: "Search", href: "#home" }].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-sm transition-colors hover:bg-background hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
