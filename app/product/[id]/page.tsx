import { Header } from '@/components/header';
import { ProductDetailView } from '@/components/product-detail-view';
import { ProductCard } from '@/components/product-card';
import { Breadcrumb } from '@/components/breadcrumb';
import { getProductById, products, categories } from '@/lib/products';
import { notFound } from 'next/navigation';

interface ProductPageProps {
   params: {
      id: string;
   };
}

export default function ProductPage({ params }: ProductPageProps) {
   const product = getProductById(params.id);

   if (!product) {
      notFound();
   }

   const category = categories.find(cat => cat.slug === product.category);
   const relatedProducts = products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);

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
                  { label: product.name },
               ]}
            />

            <div className="mt-8">
               <ProductDetailView product={product} />
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
               <section className="mt-16">
                  <h2 className="text-2xl font-bold mb-8">Related Products</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                     {relatedProducts.map(relatedProduct => (
                        <ProductCard
                           key={relatedProduct.id}
                           product={relatedProduct}
                        />
                     ))}
                  </div>
               </section>
            )}
         </div>
      </div>
   );
}

export async function generateStaticParams() {
   return products.map(product => ({
      id: product.id,
   }));
}
