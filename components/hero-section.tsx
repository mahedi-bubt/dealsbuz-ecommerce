import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-primary/5 to-accent/5 py-12">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge variant="secondary" className="w-fit">
                New Collection
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Best Electronics
                <span className="text-accent block">Deals & Offers</span>
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-md">
              Discover amazing deals on electronics, gadgets, and home appliances. Quality products at unbeatable
              prices.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="px-8">
                Shop Now
              </Button>
              <Button size="lg" variant="outline" className="px-8 bg-transparent">
                View Categories
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto">
              <img
                src="/modern-electronics-gadgets.png"
                alt="Electronics Collection"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
