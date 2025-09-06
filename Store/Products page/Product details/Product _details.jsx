// pages/product/[id].js
import { useState } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components';
import { CartContext } from '@/context/CartContext';
import { useContext } from 'react';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { addToCart } = useContext(CartContext);
  const [activeTab, setActiveTab] = useState('description');
  
  // بيانات وهمية للمنتج (سيتم استبدالها بطلب API لاحقاً)
  const product = {
    id: 1,
    name: "ساعة ذكية فاخرة",
    price: 299,
    discount: 20,
    originalPrice: 375,
    images: [
      "/images/smart-watch.jpg",
      "/images/smart-watch-2.jpg",
      "/images/smart-watch-3.jpg"
    ],
    rating: 4.8,
    reviews: 124,
    category: "إلكترونيات",
    description: "ساعة ذكية متطورة بشاشة لمس AMOLED مقاس 1.4 بوصة، مقاومة للماء حتى 50 متر، تدعم تتبع النشاط البدني ومعدل ضربات القلب، بطارية تدوم حتى 7 أيام.",
    specifications: [
      { name: "الشاشة", value: "AMOLED 1.4 بوصة" },
      { name: "المقاومة للماء", value: "5 ATM (50 متر)" },
      { name: "مدة البطارية", value: "حتى 7 أيام" },
      { name: "الميزات", value: "تتبع النشاط، معدل القلب، إشعارات الهاتف" },
      { name: "التوافق", value: "Android 6.0+, iOS 12.0+" }
    ],
    relatedProducts: [
      {
        id: 2,
        name: "حذاء رياضي حديث",
        price: 199,
        discount: 15,
        image: "/images/sports-shoes.jpg",
        rating: 4.5
      },
      {
        id: 3,
        name: "سماعات لاسلكية",
        price: 149,
        discount: 30,
        image: "/images/headphones.jpg",
        rating: 4.7
      }
    ]
  };

  const discountedPrice = product.discount 
    ? product.price * (1 - (product.discount / 100))
    : product.price;

  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  return (
    <div className="bg-[#E7F6F2] min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* القسم الأول: عرض المنتج */}
        <section className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* معرض الصور */}
            <div>
              <div className="mb-4 h-96 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
                <img 
                  src={selectedImage} 
                  alt={product.name}
                  className="h-full object-contain"
                />
              </div>
              <div className="flex gap-2">
                {product.images.map((image, index) => (
                  <button 
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`w-16 h-16 rounded-md overflow-hidden border-2 ${selectedImage === image ? 'border-[#395B64]' : 'border-transparent'}`}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
            
            {/* معلومات المنتج */}
            <div>
              <span className="text-sm text-[#395B64]">{product.category}</span>
              <h1 className="text-3xl font-bold text-[#2C3333] my-2">{product.name}</h1>
              
              <div className="flex items-center mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i}
                      xmlns="http://www.w3.org/2000/svg" 
                      className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-[#395B64] mr-2">({product.reviews} تقييم)</span>
              </div>
              
              <div className="mb-6">
                {product.discount > 0 && (
                  <div className="flex items-center">
                    <span className="text-gray-400 line-through text-lg mr-2">{product.originalPrice} ر.س</span>
                    <span className="bg-red-100 text-red-800 text-sm font-semibold px-2 py-1 rounded">
                      وفر {Math.round(100 - (product.price / product.originalPrice * 100))}%
                    </span>
                  </div>
                )}
                <p className="text-3xl font-bold text-[#2C3333]">{discountedPrice.toFixed(2)} ر.س</p>
              </div>
              
              <div className="mb-6">
                <p className="text-[#2C3333]">{product.description}</p>
              </div>
              
              <div className="flex gap-4">
                <Button 
                  variant="primary" 
                  onClick={() => addToCart(product)}
                  className="flex-1 py-3"
                >
                  أضف إلى السلة
                </Button>
                <Button 
                  variant="outline"
                  className="flex-1 py-3"
                >
                  شراء الآن
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* القسم الثاني: التفاصيل والمواصفات */}
        <section className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex gap-4">
              <button
                onClick={() => setActiveTab('description')}
                className={`py-2 px-4 font-medium ${activeTab === 'description' ? 'text-[#395B64] border-b-2 border-[#395B64]' : 'text-[#2C3333]'}`}
              >
                الوصف
              </button>
              <button
                onClick={() => setActiveTab('specifications')}
                className={`py-2 px-4 font-medium ${activeTab === 'specifications' ? 'text-[#395B64] border-b-2 border-[#395B64]' : 'text-[#2C3333]'}`}
              >
                المواصفات
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-2 px-4 font-medium ${activeTab === 'reviews' ? 'text-[#395B64] border-b-2 border-[#395B64]' : 'text-[#2C3333]'}`}
              >
                التقييمات ({product.reviews})
              </button>
            </nav>
          </div>
          
          <div className="py-4">
            {activeTab === 'description' && (
              <div>
                <h3 className="text-xl font-bold text-[#2C3333] mb-4">تفاصيل المنتج</h3>
                <p className="text-[#2C3333]">{product.description}</p>
              </div>
            )}
            
            {activeTab === 'specifications' && (
              <div>
                <h3 className="text-xl font-bold text-[#2C3333] mb-4">المواصفات الفنية</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specifications.map((spec, index) => (
                    <li key={index} className="flex border-b border-gray-100 pb-2">
                      <span className="font-medium text-[#395B64] w-1/3">{spec.name}</span>
                      <span className="text-[#2C3333]">{spec.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl font-bold text-[#2C3333] mb-4">تقييمات العملاء</h3>
                <p className="text-[#2C3333]">سيتم عرض التقييمات هنا...</p>
              </div>
            )}
          </div>
        </section>
        
        {/* منتجات ذات صلة */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#2C3333] mb-6">منتجات ذات صلة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.relatedProducts.map(relatedProduct => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}