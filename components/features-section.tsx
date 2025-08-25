import { Shield, Clock, Truck, CreditCard } from 'lucide-react';

const features = [
   {
      icon: Shield,
      title: 'হাই-কোয়ালিটি পণ্য',
      description: 'Enjoy top quality items for less',
   },
   {
      icon: Clock,
      title: '২৪/৭ লাইভ চ্যাট',
      description: 'Get instant assistance whenever you need it',
   },
   {
      icon: Truck,
      title: 'দ্রুত ও নির্ভরযোগ্য ডেলিভারি',
      description: 'Fast & reliable delivery options',
   },
   {
      icon: CreditCard,
      title: 'নিরাপদ পেমেন্ট',
      description: 'Multiple safe payment methods',
   },
];

export function FeaturesSection() {
   return (
      <section className="py-16 bg-muted/30">
         <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
               {features.map((feature, index) => (
                  <div key={index} className="text-center space-y-4">
                     <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                        <feature.icon className="h-8 w-8 text-accent" />
                     </div>
                     <h3 className="font-semibold text-lg">{feature.title}</h3>
                     <p className="text-muted-foreground text-sm">
                        {feature.description}
                     </p>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
}
