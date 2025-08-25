import { Header } from '@/components/header';
import { ProductReviews } from '@/components/product-reviews';
import { Breadcrumb } from '@/components/breadcrumb';
import { getProductById, categories } from '@/lib/products';
import { notFound } from 'next/navigation';

interface ProductReviewsPageProps {
   params: {
      id: string;
   };
}

export default function ProductReviewsPage({
   params,
}: ProductReviewsPageProps) {
   const product = getProductById(params.id);

   if (!product) {
      notFound();
   }

   const category = categories.find(cat => cat.slug === product.category);

   return (
      <div className="min-h-screen">
         {/* <Header /> */}

         <div className="container mx-auto px-4 py-8">
            <Breadcrumb
               items={[
                  {
                     label: category?.name || 'Category',
                     href: `/category/${product.category}`,
                  },
                  { label: product.name, href: `/product/${product.id}` },
                  { label: 'Reviews' },
               ]}
            />

            <div className="mt-8">
               <ProductReviews />
            </div>
         </div>
      </div>
   );
}
