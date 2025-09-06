// src/pages/admin/components/ProductFilterBar.jsx
import React from 'react';
import Button from '@/components/Button';

const ProductFilterBar = ({ 
  searchTerm, 
  setSearchTerm, 
  selectedCategory, 
  setSelectedCategory, 
  categories 
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#395B64] mb-1">بحث عن منتج</label>
          <input
            type="text"
            placeholder="ابحث باسم المنتج..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-[#A5C9CA] rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-[#395B64] mb-1">تصفية حسب الفئة</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full border border-[#A5C9CA] rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        
        <div className="flex items-end">
          <Button 
            variant="secondary"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('الكل');
            }}
            className="w-full"
          >
            إعادة تعيين الفلاتر
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductFilterBar;