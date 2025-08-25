'use client';

import { Header } from '@/components/header';
import { ProductCard } from '@/components/product-card';
import { ProductFilters, type FilterState } from '@/components/product-filters';
import { categories, getProductsByCategory } from '@/lib/products';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Grid, List, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState, useMemo } from 'react';

interface CategoryPageProps {
   params: {
      slug: string;
   };
}

type SortOption =
   | 'featured'
   | 'price-low'
   | 'price-high'
   | 'newest'
   | 'discount';

export default function CategoryPage({ params }: CategoryPageProps) {
   const category = categories.find(cat => cat.slug === params.slug);

   if (!category) {
      notFound();
   }

   const [filters, setFilters] = useState<FilterState>({
      categories: [params.slug], // Pre-select current category
      priceRange: [0, 3000],
      brands: [],
      inStock: false,
      onSale: false,
   });

   const [sortBy, setSortBy] = useState<SortOption>('featured');
   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

   const filteredAndSortedProducts = useMemo(() => {
      let products = getProductsByCategory(params.slug);

      // Apply additional filters
      products = products.filter(
         product =>
            product.price >= filters.priceRange[0] &&
            product.price <= filters.priceRange[1]
      );

      if (filters.brands.length > 0) {
         products = products.filter(
            product => product.brand && filters.brands.includes(product.brand)
         );
      }

      if (filters.inStock) {
         products = products.filter(product => product.inStock);
      }

      if (filters.onSale) {
         products = products.filter(
            product => product.discount && product.discount > 0
         );
      }

      // Apply sorting
      switch (sortBy) {
         case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
         case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
         case 'discount':
            products.sort((a, b) => (b.discount || 0) - (a.discount || 0));
            break;
         case 'newest':
            products.reverse();
            break;
         case 'featured':
         default:
            break;
      }

      return products;
   }, [params.slug, filters, sortBy]);

   const clearFilters = () => {
      setFilters({
         categories: [params.slug],
         priceRange: [0, 3000],
         brands: [],
         inStock: false,
         onSale: false,
      });
   };

   return (
      <div className="min-h-screen">
         {/* <Header /> */}

         {/* Category Header */}
         <section className="bg-muted/30 py-8">
            <div className="container mx-auto px-4">
               <div className="flex items-center justify-between">
                  <div>
                     <h1 className="text-3xl font-bold mb-2">
                        {category.name}
                     </h1>
                     <p className="text-muted-foreground">
                        Showing {filteredAndSortedProducts.length} products in{' '}
                        {category.name}
                     </p>
                  </div>

                  {/* Sort and View Options */}
                  <div className="flex items-center gap-4">
                     <Select
                        value={sortBy}
                        onValueChange={(value: SortOption) => setSortBy(value)}
                     >
                        <SelectTrigger className="w-48">
                           <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                           <SelectItem value="featured">Featured</SelectItem>
                           <SelectItem value="price-low">
                              Price: Low to High
                           </SelectItem>
                           <SelectItem value="price-high">
                              Price: High to Low
                           </SelectItem>
                           <SelectItem value="newest">Newest First</SelectItem>
                           <SelectItem value="discount">
                              Highest Discount
                           </SelectItem>
                        </SelectContent>
                     </Select>

                     <div className="flex border rounded-md">
                        <Button
                           variant={viewMode === 'grid' ? 'default' : 'ghost'}
                           size="sm"
                           className="px-3"
                           onClick={() => setViewMode('grid')}
                        >
                           <Grid className="h-4 w-4" />
                        </Button>
                        <Button
                           variant={viewMode === 'list' ? 'default' : 'ghost'}
                           size="sm"
                           className="px-3"
                           onClick={() => setViewMode('list')}
                        >
                           <List className="h-4 w-4" />
                        </Button>
                     </div>

                     {/* Mobile Filter Toggle */}
                     <Sheet>
                        <SheetTrigger asChild>
                           <Button
                              variant="outline"
                              size="sm"
                              className="lg:hidden bg-transparent"
                           >
                              <SlidersHorizontal className="h-4 w-4 mr-2" />
                              Filters
                           </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-80">
                           <ProductFilters
                              filters={filters}
                              onFiltersChange={setFilters}
                              onClearFilters={clearFilters}
                           />
                        </SheetContent>
                     </Sheet>
                  </div>
               </div>
            </div>
         </section>

         {/* Products Grid */}
         <section className="py-8">
            <div className="container mx-auto px-4">
               <div className="grid lg:grid-cols-4 gap-8">
                  {/* Filters Sidebar - Desktop */}
                  <div className="hidden lg:block">
                     <ProductFilters
                        filters={filters}
                        onFiltersChange={setFilters}
                        onClearFilters={clearFilters}
                     />
                  </div>

                  {/* Products */}
                  <div className="lg:col-span-3">
                     {filteredAndSortedProducts.length > 0 ? (
                        <div
                           className={
                              viewMode === 'grid'
                                 ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                                 : 'space-y-4'
                           }
                        >
                           {filteredAndSortedProducts.map(product => (
                              <ProductCard key={product.id} product={product} />
                           ))}
                        </div>
                     ) : (
                        <div className="text-center py-16">
                           <h3 className="text-xl font-semibold mb-2">
                              No products found
                           </h3>
                           <p className="text-muted-foreground mb-6">
                              Try adjusting your filters to see more products.
                           </p>
                           <Button onClick={clearFilters}>Clear Filters</Button>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </section>
      </div>
   );
}
