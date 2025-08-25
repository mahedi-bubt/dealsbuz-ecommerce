import { HeroSection } from '@/components/hero-section';
import { CategorySection } from '@/components/category-section';
import { FeaturedProductsSection } from '@/components/featured-products-section';
import { WeeklyProductsSection } from '@/components/weekly-products-section';
import { FeaturesSection } from '@/components/features-section';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
   return (
      <div className="min-h-screen">
         <HeroSection />

         <CategorySection />

         <FeaturedProductsSection />

         <WeeklyProductsSection />

         <FeaturesSection />

         {/* Featured Products */}

         <footer className="bg-black text-primary-foreground py-8 sm:py-12">
            <div className="container mx-auto px-4">
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                  <div className="sm:col-span-2 lg:col-span-1">
                     <h3 className="font-bold text-lg mb-4">Dealsbuz</h3>
                     <p className="text-sm opacity-90 leading-relaxed">
                        dealsbuz.Com একটি পপুলার ব্র্যান্ড ও প্রথম সারির
                        ই-কমার্স প্রতিষ্ঠান ২০১৩ সাল থেকে শতভাগ সাফল্যের সাথে
                        ব্যবসা করে আসছে । আমাদের রয়েছে নিজস্ব বেশ কিছু প্রোডাক্ট
                        ও ইমপোর্ট করা কোয়ালিটি সম্পন্ন নানারকম প্রোডাক্ট।
                     </p>
                  </div>
                  <div>
                     <h4 className="font-semibold mb-4">Quick Links</h4>
                     <ul className="space-y-2 text-sm">
                        <li>
                           <Link
                              href="/terms"
                              className="hover:text-accent transition-colors"
                           >
                              Terms & Conditions
                           </Link>
                        </li>
                        <li>
                           <Link
                              href="/privacy"
                              className="hover:text-accent transition-colors"
                           >
                              Privacy Policy
                           </Link>
                        </li>
                        <li>
                           <Link
                              href="/delivery"
                              className="hover:text-accent transition-colors"
                           >
                              Delivery Rules
                           </Link>
                        </li>
                        <li>
                           <Link
                              href="/returns"
                              className="hover:text-accent transition-colors"
                           >
                              Return Policy
                           </Link>
                        </li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-semibold mb-4">Contact Us</h4>
                     <div className="space-y-2 text-sm leading-relaxed">
                        <p>dealsbuz99@gmail.com</p>
                        <p>01970049229, 01914551556</p>
                        <p>
                           Sun Computer IT, Apex Footwear Road, Kaliakair,
                           Gazipur
                        </p>
                     </div>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-1">
                     <h4 className="font-semibold mb-4">Our Social Page</h4>
                     <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                        <Button
                           size="sm"
                           variant="secondary"
                           className="w-full sm:w-auto lg:w-full"
                        >
                           Facebook
                        </Button>
                        <Button
                           size="sm"
                           variant="secondary"
                           className="w-full sm:w-auto lg:w-full"
                        >
                           WhatsApp
                        </Button>
                     </div>
                  </div>
               </div>
               <div className="border-t border-primary-foreground/20 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm">
                  <p>
                     &copy; 2024 Dealsbuz. All Rights Reserved. Developed by
                     Hostingbuz
                  </p>
               </div>
            </div>
         </footer>
      </div>
   );
}
