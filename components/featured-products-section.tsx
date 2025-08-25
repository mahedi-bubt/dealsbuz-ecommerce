"use client"

import { useState } from "react"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const tabs = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "New Arrivals" },
  { id: "top-rated", label: "Top Rated" },
  { id: "best-seller", label: "Best Seller" },
]

export function FeaturedProductsSection() {
  const [activeTab, setActiveTab] = useState("featured")
  const [currentSlide, setCurrentSlide] = useState(0)

  const getFilteredProducts = () => {
    switch (activeTab) {
      case "new":
        return products.filter((p) => p.isNew).slice(0, 8)
      case "top-rated":
        return products.filter((p) => p.rating >= 4.5).slice(0, 8)
      case "best-seller":
        return products.filter((p) => p.isBestSeller).slice(0, 8)
      default:
        return products.slice(0, 8)
    }
  }

  const filteredProducts = getFilteredProducts()
  const itemsPerSlide = 4
  const maxSlides = Math.ceil(filteredProducts.length / itemsPerSlide)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides)
  }

  const getCurrentProducts = () => {
    const start = currentSlide * itemsPerSlide
    return filteredProducts.slice(start, start + itemsPerSlide)
  }

  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Discover our handpicked selection of the best electronics and gadgets
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id)
                setCurrentSlide(0)
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {getCurrentProducts().map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {maxSlides > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background shadow-lg"
                onClick={prevSlide}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background shadow-lg"
                onClick={nextSlide}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>

        {maxSlides > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: maxSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentSlide === index ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
