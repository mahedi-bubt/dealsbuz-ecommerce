'use client';

import Link from 'next/link';
import { categories } from '@/lib/products';
import Image from 'next/image';

const categoryIcons = {
   electronics: '/smartphone-icon.png',
   'safety-gadget': '/camera-icon.png',
   'kitchen-appliances': '/speaker-icon.png',
   'smart-watch': '/smartwatch-icon.png',
};

export function CategorySection() {
   return (
      <section className="bg-background border-b ">
         <div className="container mx-auto px-4 py-4 sm:py-6">
            <div className="flex overflow-x-auto scrollbar-hide gap-4 sm:gap-6 md:grid md:grid-cols-4 md:gap-8 pb-2 md:pb-0">
               {categories.map(category => (
                  <Link
                     key={category.id}
                     href={`/category/${category.slug}`}
                     className="flex flex-col items-center group hover:scale-101 transition-transform duration-200 flex-shrink-0 min-w-[80px] sm:min-w-[100px] md:min-w-0"
                  >
                     <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 xl:w-[150px] xl:h-[150px] rounded-full bg-gradient-to-br from-primary/10 to-accent/20 flex items-center justify-center mb-2 sm:mb-3 group-hover:shadow-lg transition-all duration-300 border-2 border-transparent group-hover:border-accent/30 overflow-hidden">
                        <Image
                           src={
                              categoryIcons[
                                 category.slug as keyof typeof categoryIcons
                              ] || '/placeholder.svg'
                           }
                           alt={`${category.name} icon`}
                           width={150}
                           height={150}
                           className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                     </div>
                     <span className="text-xs sm:text-sm md:text-base font-medium text-center text-foreground group-hover:text-primary transition-colors line-clamp-2 max-w-[80px] sm:max-w-[100px] md:max-w-none">
                        {category.name}
                     </span>
                  </Link>
               ))}
            </div>
         </div>
      </section>
   );
}
