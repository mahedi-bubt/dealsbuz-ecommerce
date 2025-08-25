"use client"

import type React from "react"
import { Search, Menu, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart"
import { categories } from "@/lib/products"
import { CartDrawer } from "@/components/cart-drawer"
import { SearchSuggestions } from "@/components/search-suggestions"
import { UserMenu } from "@/components/user-menu"
import Link from "next/link"
import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"

export function Header() {
  const { getTotalPrice } = useCart()
  const [searchQuery, setSearchQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const totalPrice = getTotalPrice()
  const router = useRouter()
  const searchRef = useRef<HTMLDivElement>(null)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setShowSuggestions(false)
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleSuggestionSelect = (suggestion: string) => {
    setSearchQuery(suggestion)
    setShowSuggestions(false)
  }

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top Header */}
      <div className="container mx-auto px-4">
        <div className="flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="h-6 w-6 sm:h-8 sm:w-8 rounded bg-accent"></div>
            <span className="text-lg sm:text-xl font-bold text-foreground hidden sm:block">Dealsbuz</span>
            <span className="text-lg sm:text-xl font-bold text-foreground sm:hidden">DB</span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-md mx-4" ref={searchRef}>
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search Product Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                className="pl-10 pr-4 h-10"
              />
              <SearchSuggestions query={searchQuery} onSelect={handleSuggestionSelect} isVisible={showSuggestions} />
            </form>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
            {/* Total Price - Better responsive visibility */}
            <div className="hidden sm:block text-xs lg:text-sm text-muted-foreground">
              <div className="hidden lg:block text-xs">TOTAL PRICE</div>
              <div className="font-semibold text-foreground">৳ {totalPrice.toFixed(2)}</div>
            </div>
            <CartDrawer />
            <UserMenu />
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        <div className="md:hidden pb-3" ref={searchRef}>
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search Product Name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              className="pl-10 pr-4 h-10"
            />
            <SearchSuggestions query={searchQuery} onSelect={handleSuggestionSelect} isVisible={showSuggestions} />
          </form>
        </div>
      </div>

      {/* Navigation - Desktop */}
      <div className="hidden md:block border-t bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <nav className="flex h-12 items-center space-x-6 lg:space-x-8 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="text-sm font-medium hover:text-accent transition-colors whitespace-nowrap py-3"
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-1">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-colors py-3 px-2 rounded-md min-h-[44px] min-w-[44px] flex items-center border-b border-border last:border-b-0"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
