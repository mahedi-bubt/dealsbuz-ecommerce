export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  category: string
  description: string
  inStock: boolean
  specifications?: Record<string, string>
  features?: string[]
  brand?: string
  model?: string
  rating?: number
  isNew?: boolean
  isBestSeller?: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
}

export const categories: Category[] = [
  { id: "1", name: "Electronics", slug: "electronics" },
  { id: "2", name: "Safety Gadgets", slug: "safety-gadget" },
  { id: "3", name: "Kitchen Appliances", slug: "kitchen-appliances" },
  { id: "4", name: "Smart Watches", slug: "smart-watch" },
]

export const products: Product[] = [
  {
    id: "1",
    name: "Neck Fan - China",
    price: 600,
    originalPrice: 950,
    discount: 37,
    image: "/placeholder-a4d2s.png",
    category: "electronics",
    description: "Portable neck fan for personal cooling with adjustable speed settings and long battery life",
    inStock: true,
    brand: "CoolBreeze",
    model: "NF-2024",
    rating: 4.2,
    isNew: true,
    isBestSeller: false,
    specifications: {
      "Battery Life": "8-12 hours",
      "Charging Time": "2-3 hours",
      "Speed Settings": "3 levels",
      Weight: "280g",
      Material: "ABS Plastic",
    },
    features: [
      "Hands-free operation",
      "Adjustable neck strap",
      "USB-C charging",
      "Quiet operation",
      "Lightweight design",
    ],
  },
  {
    id: "2",
    name: "Exclusive Fan",
    price: 1250,
    originalPrice: 1550,
    discount: 19,
    image: "/placeholder-zw4ar.png",
    category: "electronics",
    description: "Modern desktop fan with exclusive design featuring powerful airflow and energy efficiency",
    inStock: true,
    brand: "AirFlow",
    model: "EX-1250",
    rating: 4.8,
    isNew: false,
    isBestSeller: true,
    specifications: {
      Power: "45W",
      "Speed Settings": "5 levels",
      "Noise Level": "< 35dB",
      "Blade Diameter": "12 inches",
      Material: "Premium Plastic",
    },
    features: ["Remote control included", "Timer function", "Oscillation feature", "LED display", "Energy efficient"],
  },
  {
    id: "3",
    name: "Rechargeable Fan JR-5500",
    price: 1150,
    originalPrice: 1350,
    discount: 15,
    image: "/blue-portable-fan.png",
    category: "electronics",
    description: "Portable rechargeable fan with long battery life and multiple speed settings",
    inStock: true,
    brand: "PowerFan",
    model: "JR-5500",
    rating: 4.5,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "4",
    name: "Niyama kingsham-KL880",
    price: 1950,
    originalPrice: 2250,
    discount: 13,
    image: "/placeholder-5mt7i.png",
    category: "electronics",
    description: "Adjustable standing fan with remote control and advanced features",
    inStock: true,
    brand: "Niyama",
    model: "KL880",
    rating: 4.3,
    isNew: false,
    isBestSeller: false,
  },
  {
    id: "5",
    name: "Double Ended Spray Fan",
    price: 1600,
    originalPrice: 2250,
    discount: 29,
    image: "/gold-spray-fan-misting.png",
    category: "electronics",
    description: "Innovative spray fan with misting feature for enhanced cooling experience",
    inStock: true,
    brand: "MistCool",
    model: "DE-2024",
    rating: 4.6,
    isNew: true,
    isBestSeller: false,
  },
  {
    id: "6",
    name: "LR2018 Fan",
    price: 990,
    originalPrice: 1050,
    discount: 6,
    image: "/placeholder-m6hxa.png",
    category: "electronics",
    description: "Compact handheld fan in multiple colors with ergonomic design",
    inStock: true,
    brand: "HandyFan",
    model: "LR2018",
    rating: 4.1,
    isNew: false,
    isBestSeller: true,
  },
]

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.category === categorySlug)
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}
