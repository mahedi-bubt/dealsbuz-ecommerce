"use client"

import type { Product } from "@/lib/products"
import { useCart } from "@/lib/cart"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Star, Heart, Share2, ShoppingCart, Plus, Minus, Truck, Shield, RotateCcw } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

interface ProductDetailViewProps {
  product: Product
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name} added to your cart.`,
    })
  }

  const handleBuyNow = () => {
    handleAddToCart()
    // In a real app, this would redirect to checkout
    toast({
      title: "Redirecting to checkout",
      description: "Taking you to the checkout page...",
    })
  }

  // Mock additional images for gallery
  const productImages = [product.image, product.image, product.image]

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Product Images */}
      <div className="space-y-4">
        <div className="relative aspect-square overflow-hidden rounded-lg border">
          {product.discount && (
            <Badge className="absolute left-4 top-4 z-10 bg-destructive text-destructive-foreground text-sm">
              {product.discount}% OFF
            </Badge>
          )}
          <Image
            src={productImages[selectedImage] || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Image Thumbnails */}
        <div className="flex gap-2">
          {productImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`relative w-20 h-20 rounded border-2 overflow-hidden ${
                selectedImage === index ? "border-accent" : "border-border"
              }`}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${product.name} view ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">(4.5) 128 reviews</span>
            </div>
          </div>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        {/* Price */}
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold">৳{product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">৳{product.originalPrice}</span>
            )}
            {product.discount && (
              <Badge variant="destructive" className="text-sm">
                Save {product.discount}%
              </Badge>
            )}
          </div>
          {product.originalPrice && (
            <p className="text-sm text-green-600">You save ৳{product.originalPrice - product.price}</p>
          )}
        </div>

        <Separator />

        {/* Quantity and Actions */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="font-medium">Quantity:</span>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button size="sm" variant="outline" onClick={() => setQuantity(quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button size="lg" className="flex-1" onClick={handleBuyNow}>
              Buy Now
            </Button>
            <Button size="lg" variant="outline" className="flex-1 bg-transparent" onClick={handleAddToCart}>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          </div>

          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="bg-transparent">
              <Heart className="h-4 w-4 mr-2" />
              Wishlist
            </Button>
            <Button size="sm" variant="outline" className="bg-transparent">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <Separator />

        {/* Features */}
        <div className="space-y-4">
          <h3 className="font-semibold">Key Features</h3>
          <div className="grid gap-3">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-accent" />
              <span className="text-sm">Free delivery on orders over ৳1000</span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-accent" />
              <span className="text-sm">1 year warranty included</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="h-5 w-5 text-accent" />
              <span className="text-sm">7 days return policy</span>
            </div>
          </div>
        </div>

        {/* Stock Status */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Availability:</span>
              <Badge variant={product.inStock ? "default" : "destructive"}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>
            {product.inStock && (
              <p className="text-sm text-muted-foreground mt-2">Order within 2 hours for same-day delivery</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
