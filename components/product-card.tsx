'use client';

import type { Product } from '@/lib/products';
import { useCart } from '@/lib/cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
   product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
   const { addItem } = useCart();
   const { toast } = useToast();

   const handleAddToCart = () => {
      addItem(product);
      toast({
         title: 'Added to cart',
         description: `${product.name} has been added to your cart.`,
      });
   };

   return (
      <Card className="group overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.02] w-full max-w-sm mx-auto">
         <CardContent className="p-0">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden bg-muted">
               {product.discount && (
                  <Badge className="absolute left-2 top-2 z-10 bg-destructive text-destructive-foreground text-xs font-semibold">
                     -{product.discount}%
                  </Badge>
               )}
               <Link href={`/product/${product.id}`}>
                  <Image
                     src={product.image || '/placeholder.svg'}
                     alt={product.name}
                     fill
                     className="object-cover transition-transform duration-300 group-hover:scale-110"
                     sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
               </Link>
            </div>

            {/* Product Info */}
            <div className="p-3 sm:p-4">
               <Link href={`/product/${product.id}`}>
                  <h3 className="font-medium text-sm sm:text-base mb-2 hover:text-accent transition-colors line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem]">
                     {product.name}
                  </h3>
               </Link>

               {/* Price */}
               <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-base sm:text-lg text-primary">
                     ৳{product.price}
                  </span>
                  {product.originalPrice && (
                     <span className="text-xs sm:text-sm text-muted-foreground line-through">
                        ৳{product.originalPrice}
                     </span>
                  )}
               </div>

               {/* Stock Status */}
               <div className="mb-3">
                  <Badge
                     variant={product.inStock ? 'secondary' : 'destructive'}
                     className="text-xs"
                  >
                     {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
               </div>

               <div className="flex flex-col sm:flex-row gap-2">
                  <Button
                     size="sm"
                     variant="outline"
                     className="flex-1 text-xs sm:text-sm bg-transparent min-h-[44px] min-w-[44px] flex items-center justify-center"
                     onClick={handleAddToCart}
                     disabled={!product.inStock}
                  >
                     <span className="hidden sm:inline">অর্ডার করুন</span>
                     <span className="sm:hidden">Order</span>
                  </Button>
                  <Button
                     size="sm"
                     className="flex-1 text-xs sm:text-sm min-h-[44px] min-w-[44px] flex items-center justify-center"
                     onClick={handleAddToCart}
                     disabled={!product.inStock}
                  >
                     <span className="hidden sm:inline">কার্ট এ যোগ করুন</span>
                     <span className="sm:hidden">Add to Cart</span>
                  </Button>
               </div>
            </div>
         </CardContent>
      </Card>
   );
}
