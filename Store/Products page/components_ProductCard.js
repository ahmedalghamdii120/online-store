import Link from 'next/link';

export default function ProductCard({ product }) {
  const discountedPrice = product.discount 
    ? product.price * (1 - (product.discount / 100))
    : product.price;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
      <Link href={`/products/${product.id}`}>
        <a className="block">
          <div className="relative">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-56 object-contain p-4"
            />
            
            {/* شارة الخصم */}
            {product.discount > 0 && (
              <div className="absolute top-4 left-4 bg-[#395B64] text-white px-3 py-1 rounded-full font-bold">
                {product.discount}% خصم
              </div>
            )}
            
            {/* شارة التقييم */}
            <div className="absolute top-4 right-4 flex items-center bg-white px-2 py-1 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="ml-1 text-[#2C3333] font-medium">{product.rating}</span>
            </div>
            
            {/* شارات خاصة */}
            {product.isNew && (
              <div className="absolute bottom-4 left-4 bg-[#A5C9CA] text-[#2C3333] px-3 py-1 rounded-full font-bold text-sm">
                جديد
              </div>
            )}
            {product.isFeatured && (
              <div className="absolute bottom-4 right-4 bg-[#2C3333] text-white px-3 py-1 rounded-full font-bold text-sm">
                مميز
              </div>
            )}
          </div>
          
          <div className="p-4">
            <span className="text-sm text-[#395B64]">{product.category}</span>
            <h3 className="font-bold text-lg text-[#2C3333] my-2 hover:text-[#395B64] transition">
              {product.name}
            </h3>
            
            <div className="flex justify-between items-center mt-4">
              <div>
                {product.discount > 0 && (
                  <p className="text-gray-400 line-through text-sm">{product.price.toFixed(2)} ر.س</p>
                )}
                <p className="text-xl font-bold text-[#2C3333]">{discountedPrice.toFixed(2)} ر.س</p>
              </div>
              
              <button 
                className="bg-[#A5C9CA] hover:bg-[#395B64] text-white p-2 rounded-full transition"
                onClick={(e) => {
                  e.preventDefault();
                  // إضافة للسلة
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
          </div>
        </a>
      </Link>
    </div>
  );
}