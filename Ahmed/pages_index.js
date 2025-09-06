import { Hero, FeaturedProducts, CategoryFilters, QuickLinks } from '@/components';

export default function Home() {
  return (
    <div className="bg-[#E7F6F2] min-h-screen">
      <Header />
      <Hero 
        title="مرحباً بكم في متجر أحمد"
        subtitle="أفضل المنتجات بأفضل الأسعار"
        cta="تصفح المنتجات"
      />
      <CategoryFilters />
      <FeaturedProducts />
      <QuickLinks />
      <Footer />
    </div>
  );
}