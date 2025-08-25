"use client"

import { useState } from "react"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function WeeklyProductsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const weeklyProducts = products
    .filter((p) => p.rating >= 4.0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 12)

  const getItemsPerSlide = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1280) return 5 // xl
      if (window.innerWidth >= 1024) return 4 // lg
      if (window.innerWidth >= 768) return 3 // md
      if (window.innerWidth >= 640) return 2 // sm
    }
    return 1 // default mobile
  }

  const itemsPerSlide = getItemsPerSlide()
  const maxSlides = Math.ceil(weeklyProducts.length / itemsPerSlide)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides)
  }

  const getCurrentProducts = () => {
    const start = currentSlide * itemsPerSlide
    return weeklyProducts.slice(start, start + itemsPerSlide)
  }

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Top Weekly Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Most popular products this week based on customer ratings and sales
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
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
