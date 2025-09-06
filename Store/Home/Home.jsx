import { useState, useEffect } from 'react';
import { Hero, ProductSlider, CategoryFilters, QuickLinks, Testimonials, Newsletter } from '@/components';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // محاكاة جلب البيانات من API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // بيانات وهمية للمنتجات
        const mockProducts = [
          {
            id: 1,
            name: "ساعة ذكية فاخرة",
            price: 299,
            discount: 20,
            image: "/images/smart-watch.jpg",
            rating: 4.8,
            category: "إلكترونيات"
          },
          {
            id: 2,
            name: "حذاء رياضي حديث",
            price: 199,
            discount: 15,
            image: "/images/sports-shoes.jpg",
            rating: 4.5,
            category: "أزياء"
          },
          {
            id: 3,
            name: "سماعات لاسلكية",
            price: 149,
            discount: 30,
            image: "/images/headphones.jpg",
            rating: 4.7,
            category: "إلكترونيات"
          },
          {
            id: 4,
            name: "عطر رجالي فاخر",
            price: 249,
            discount: 10,
            image: "/images/perfume.jpg",
            rating: 4.9,
            category: "عطور"
          }
        ];

        // فئات وهمية
        const mockCategories = [
          { id: 1, name: "إلكترونيات", icon: "💻", count: 24 },
          { id: 2, name: "أزياء", icon: "👕", count: 18 },
          { id: 3, name: "منزلية", icon: "🏠", count: 15 },
          { id: 4, name: "عطور", icon: "🌸", count: 12 },
          { id: 5, name: "ألعاب", icon: "🎮", count: 9 },
          { id: 6, name: "كتب", icon: "📚", count: 7 }
        ];

        setFeaturedProducts(mockProducts);
        setCategories(mockCategories);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E7F6F2]">
        <div className="text-[#2C3333] text-xl">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#E7F6F2] min-h-screen">
      {/* الهيدر */}
      <Header />
      
      {/* قسم البطل الرئيسي */}
      <Hero 
        title="مرحباً بكم في متجر أحمد"
        subtitle="اكتشف أحدث المنتجات بأسعار تنافسية"
        cta="تصفح المنتجات"
        image="/images/hero-bg.jpg"
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* تصفية الفئات */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2C3333] mb-6 text-center">تصفح حسب الفئة</h2>
          <CategoryFilters categories={categories} />
        </section>
        
        {/* عروض مميزة */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#2C3333]">عروض مميزة</h2>
            <a href="/products" className="text-[#395B64] hover:text-[#2C3333] font-medium">
              عرض الكل →
            </a>
          </div>
          <ProductSlider products={featuredProducts} />
        </section>
        
        {/* قسم التخفيضات */}
        <section className="bg-gradient-to-r from-[#395B64] to-[#2C3333] rounded-2xl p-8 mb-16 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:w-1/2">
              <h2 className="text-3xl font-bold mb-4">تخفيضات تصل إلى 50%!</h2>
              <p className="mb-6 opacity-90">
                استفد من عروضنا الحصرية على مجموعة واسعة من المنتجات. 
                العروض سارية لفترة محدودة فقط.
              </p>
              <button className="bg-[#A5C9CA] text-[#2C3333] hover:bg-white px-6 py-3 rounded-full font-bold transition">
                تسوق الآن
              </button>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <div className="absolute -top-4 -right-4 bg-[#A5C9CA] text-[#2C3333] rounded-full w-16 h-16 flex items-center justify-center text-xl font-bold">
                  50%
                </div>
                <img 
                  src="/images/discount-product.png" 
                  alt="منتج مخفض" 
                  className="w-64 h-64 object-contain"
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* أراء العملاء */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2C3333] mb-6 text-center">ماذا يقول عملاؤنا</h2>
          <Testimonials />
        </section>
        
        {/* الروابط السريعة */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2C3333] mb-6 text-center">روابط سريعة</h2>
          <QuickLinks />
        </section>
        
        {/* النشرة البريدية */}
        <section className="mb-16">
          <Newsletter />
        </section>
      </main>
      
      {/* الفوتر */}
      <Footer />
    </div>
  );
}