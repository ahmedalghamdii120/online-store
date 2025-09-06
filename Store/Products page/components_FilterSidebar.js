import { useState } from 'react';

export default function FilterSidebar({ categories, filters, onFilterChange, productCount }) {
  const [priceRange, setPriceRange] = useState([filters.minPrice, filters.maxPrice]);

  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = Number(value);
    setPriceRange(newRange);
    
    // تحديث الفلتر بعد تغيير السعر
    onFilterChange({ 
      minPrice: newRange[0], 
      maxPrice: newRange[1] 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-[#2C3333]">التصفية</h2>
        <button 
          onClick={() => {
            setPriceRange([0, 5000]);
            onFilterChange({
              category: '',
              minPrice: 0,
              maxPrice: 5000,
              rating: 0
            });
          }}
          className="text-[#395B64] hover:text-[#2C3333] text-sm"
        >
          إعادة تعيين
        </button>
      </div>
      
      {/* فلتر الفئات */}
      <div className="mb-8">
        <h3 className="font-bold text-lg text-[#2C3333] mb-4">الفئات</h3>
        <ul className="space-y-2">
          <li>
            <button 
              className={`w-full text-left py-2 px-4 rounded-full ${filters.category === '' ? 'bg-[#A5C9CA] text-[#2C3333]' : 'hover:bg-[#E7F6F2]'}`}
              onClick={() => onFilterChange({ category: '' })}
            >
              الكل <span className="text-sm opacity-75">({productCount})</span>
            </button>
          </li>
          {categories.map(category => (
            <li key={category.id}>
              <button 
                className={`w-full text-left py-2 px-4 rounded-full ${filters.category === category.name ? 'bg-[#A5C9CA] text-[#2C3333]' : 'hover:bg-[#E7F6F2]'}`}
                onClick={() => onFilterChange({ category: category.name })}
              >
                {category.name} <span className="text-sm opacity-75">({category.count})</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      
      {/* فلتر السعر */}
      <div className="mb-8">
        <h3 className="font-bold text-lg text-[#2C3333] mb-4">السعر (ر.س)</h3>
        <div className="flex gap-3 mb-4">
          <div className="flex-1">
            <label className="text-sm text-[#395B64] mb-1 block">من</label>
            <input
              type="number"
              min="0"
              max="10000"
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(0, e.target.value)}
              className="w-full border border-[#A5C9CA] rounded-full px-4 py-2 focus:outline-none focus:border-[#395B64]"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm text-[#395B64] mb-1 block">إلى</label>
            <input
              type="number"
              min="0"
              max="10000"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(1, e.target.value)}
              className="w-full border border-[#A5C9CA] rounded-full px-4 py-2 focus:outline-none focus:border-[#395B64]"
            />
          </div>
        </div>
        
        <div className="mt-6">
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => handlePriceChange(1, e.target.value)}
            className="w-full h-2 bg-[#A5C9CA] rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-[#395B64] mt-1">
            <span>0</span>
            <span>2500</span>
            <span>5000+</span>
          </div>
        </div>
      </div>
      
      {/* فلتر التقييم */}
      <div className="mb-8">
        <h3 className="font-bold text-lg text-[#2C3333] mb-4">التقييم</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map(rating => (
            <button 
              key={rating}
              className={`flex items-center w-full py-2 px-4 rounded-full ${filters.rating === rating ? 'bg-[#A5C9CA] text-[#2C3333]' : 'hover:bg-[#E7F6F2]'}`}
              onClick={() => onFilterChange({ rating: filters.rating === rating ? 0 : rating })}
            >
              {[...Array(5)].map((_, i) => (
                <svg 
                  key={i}
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-2">فما فوق</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* فلتر الخصائص */}
      <div>
        <h3 className="font-bold text-lg text-[#2C3333] mb-4">خصائص</h3>
        <div className="space-y-3">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-[#395B64] rounded"
            />
            <span className="ml-2 text-[#2C3333]">منتجات جديدة</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-[#395B64] rounded"
            />
            <span className="ml-2 text-[#2C3333]">منتجات مميزة</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-[#395B64] rounded"
            />
            <span className="ml-2 text-[#2C3333]">عروض خاصة</span>
          </label>
        </div>
      </div>
    </div>
  );
}