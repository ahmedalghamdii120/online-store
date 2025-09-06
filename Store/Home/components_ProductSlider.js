import { useState } from 'react';
import ProductCard from './ProductCard';

export default function ProductSlider({ products }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % Math.ceil(products.length / 4));
  };
  
  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + Math.ceil(products.length / 4)) % Math.ceil(products.length / 4));
  };
  
  const visibleProducts = products.slice(currentIndex * 4, (currentIndex * 4) + 4);

  return (
    <div className="relative">
      <button 
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 bg-white rounded-full p-2 shadow-lg z-10 hover:bg-[#E7F6F2]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#395B64]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      <button 
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 bg-white rounded-full p-2 shadow-lg z-10 hover:bg-[#E7F6F2]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#395B64]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}