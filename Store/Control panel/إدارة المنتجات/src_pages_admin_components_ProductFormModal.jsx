// src/pages/admin/components/ProductFormModal.jsx
import React from 'react';
import Button from '@/components/Button';

const ProductFormModal = ({ 
  showModal, 
  setShowModal, 
  currentProduct, 
  handleSaveProduct 
}) => {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#2C3333]">
              {currentProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
            </h2>
            <button 
              onClick={() => setShowModal(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <form onSubmit={handleSaveProduct}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-[#395B64] mb-1">اسم المنتج</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={currentProduct?.name || ''}
                  className="w-full border border-[#A5C9CA] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#395B64] mb-1">الفئة</label>
                <select
                  name="category"
                  defaultValue={currentProduct?.category || ''}
                  className="w-full border border-[#A5C9CA] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                  required
                >
                  <option value="">اختر فئة</option>
                  <option value="إلكترونيات">إلكترونيات</option>
                  <option value="أزياء">أزياء</option>
                  <option value="عطور">عطور</option>
                  <option value="منزلية">منزلية</option>
                  <option value="ألعاب">ألعاب</option>
                  <option value="كتب">كتب</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#395B64] mb-1">السعر (ر.س)</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  defaultValue={currentProduct?.price || ''}
                  className="w-full border border-[#A5C9CA] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#395B64] mb-1">الخصم (%)</label>
                <input
                  type="number"
                  name="discount"
                  min="0"
                  max="100"
                  defaultValue={currentProduct?.discount || 0}
                  className="w-full border border-[#A5C9CA] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#395B64] mb-1">الكمية في المخزون</label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  defaultValue={currentProduct?.stock || ''}
                  className="w-full border border-[#A5C9CA] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#395B64] mb-1">رابط الصورة</label>
                <input
                  type="text"
                  name="image"
                  defaultValue={currentProduct?.image || ''}
                  placeholder="https://example.com/image.jpg"
                  className="w-full border border-[#A5C9CA] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-[#395B64] mb-1">وصف المنتج</label>
                <textarea
                  name="description"
                  defaultValue={currentProduct?.description || ''}
                  rows="3"
                  className="w-full border border-[#A5C9CA] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                  required
                ></textarea>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <Button 
                type="button"
                variant="outline"
                onClick={() => setShowModal(false)}
              >
                إلغاء
              </Button>
              <Button 
                type="submit"
                variant="primary"
              >
                {currentProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductFormModal;