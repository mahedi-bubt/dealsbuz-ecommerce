'use client';

import { Header } from '@/components/header';
import { ProductCard } from '@/components/product-card';
import { ProductFilters, type FilterState } from '@/components/product-filters';
import { products } from '@/lib/products';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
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

type SortOption =
   | 'relevance'
   | 'price-low'
   | 'price-high'
   | 'newest'
   | 'discount';

export default function SearchPage() {
   const searchParams = useSearchParams();
   const query = searchParams.get('q') || '';

   const [filters, setFilters] = useState<FilterState>({
      categories: [],
      priceRange: [0, 3000],
      brands: [],
      inStock: false,
      onSale: false,
   });

   const [sortBy, setSortBy] = useState<SortOption>('relevance');
   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

   const filteredAndSortedProducts = useMemo(() => {
      let filtered = products;

      // Apply search query filter
      if (query) {
         filtered = filtered.filter(
            product =>
               product.name.toLowerCase().includes(query.toLowerCase()) ||
               product.description
                  .toLowerCase()
                  .includes(query.toLowerCase()) ||
               product.category.toLowerCase().includes(query.toLowerCase()) ||
               product.brand?.toLowerCase().includes(query.toLowerCase())
         );
      }

      // Apply category filter
      if (filters.categories.length > 0) {
         filtered = filtered.filter(product =>
            filters.categories.includes(product.category)
         );
      }

      // Apply price range filter
      filtered = filtered.filter(
         product =>
            product.price >= filters.priceRange[0] &&
            product.price <= filters.priceRange[1]
      );

      // Apply brand filter
      if (filters.brands.length > 0) {
         filtered = filtered.filter(
            product => product.brand && filters.brands.includes(product.brand)
         );
      }

      // Apply stock filter
      if (filters.inStock) {
         filtered = filtered.filter(product => product.inStock);
      }

      // Apply sale filter
      if (filters.onSale) {
         filtered = filtered.filter(
            product => product.discount && product.discount > 0
         );
      }

      // Apply sorting
      switch (sortBy) {
         case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
         case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
         case 'discount':
            filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
            break;
         case 'newest':
            // In a real app, you'd sort by creation date
            filtered.reverse();
            break;
         case 'relevance':
         default:
            // Keep original order for relevance
            break;
      }

      return filtered;
   }, [query, filters, sortBy]);

   const clearFilters = () => {
      setFilters({
         categories: [],
         priceRange: [0, 3000],
         brands: [],
         inStock: false,
         onSale: false,
      });
   };

   return (
      <div className="min-h-screen">
         {/* <Header /> */}

         {/* Search Results Header */}
         <section className="bg-muted/30 py-8">
            <div className="container mx-auto px-4">
               <div className="flex items-center justify-between mb-4">
                  <div>
                     <h1 className="text-3xl font-bold mb-2">
                        {query
                           ? `Search Results for "${query}"`
                           : 'All Products'}
                     </h1>
                     <p className="text-muted-foreground">
                        {filteredAndSortedProducts.length > 0
                           ? `Showing ${filteredAndSortedProducts.length} products`
                           : 'No products found'}
                     </p>
                  </div>

                  {/* Sort and View Controls */}
                  <div className="flex items-center gap-4">
                     <Select
                        value={sortBy}
                        onValueChange={(value: SortOption) => setSortBy(value)}
                     >
                        <SelectTrigger className="w-48">
                           <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                           <SelectItem value="relevance">
                              Most Relevant
                           </SelectItem>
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

         {/* Main Content */}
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

                  {/* Products Grid */}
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
                              {query
                                 ? `No results for "${query}"`
                                 : 'No products found'}
                           </h3>
                           <p className="text-muted-foreground mb-6">
                              Try adjusting your search terms or filters to find
                              what you're looking for.
                           </p>
                           <div className="flex gap-4 justify-center">
                              <Button onClick={clearFilters} variant="outline">
                                 Clear Filters
                              </Button>
                              <Button asChild>
                                 <a href="/">Browse All Products</a>
                              </Button>
                           </div>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </section>
      </div>
   );
}
