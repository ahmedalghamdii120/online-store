// src/pages/admin/products.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/layouts/AdminLayout';
import { Button } from '@/components';

const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  
  // فئات المنتجات
  const categories = ['الكل', 'إلكترونيات', 'أزياء', 'عطور', 'منزلية', 'ألعاب', 'كتب'];
  
  // بيانات وهمية للمنتجات
  const mockProducts = [
    {
      id: 1,
      name: "ساعة ذكية فاخرة",
      description: "ساعة ذكية متطورة مع شاشة AMOLED ومقاومة للماء",
      price: 299,
      discount: 20,
      stock: 15,
      category: "إلكترونيات",
      image: "/images/smart-watch.jpg",
      rating: 4.8
    },
    {
      id: 2,
      name: "حذاء رياضي حديث",
      description: "حذاء رياضي خفيف الوزن مع دعم فائق للراحة",
      price: 199,
      discount: 15,
      stock: 32,
      category: "أزياء",
      image: "/images/sports-shoes.jpg",
      rating: 4.5
    },
    {
      id: 3,
      name: "سماعات لاسلكية",
      description: "سماعات بلوتوث مع عزل صوتي وتشغيل حتى 20 ساعة",
      price: 149,
      discount: 30,
      stock: 8,
      category: "إلكترونيات",
      image: "/images/headphones.jpg",
      rating: 4.7
    },
    {
      id: 4,
      name: "عطر رجالي فاخر",
      description: "عطر برائحة خشبية دافئة مع بقاء طويل الأمد",
      price: 249,
      discount: 10,
      stock: 21,
      category: "عطور",
      image: "/images/perfume.jpg",
      rating: 4.9
    },
    {
      id: 5,
      name: "لعبة ذكاء خشبية",
      description: "لعبة ذكاء لتنمية المهارات العقلية للأطفال",
      price: 89,
      discount: 0,
      stock: 45,
      category: "ألعاب",
      image: "/images/puzzle.jpg",
      rating: 4.6
    },
    {
      id: 6,
      name: "كتاب تطوير الذات",
      description: "كتاب لتحسين المهارات الشخصية والمهنية",
      price: 59,
      discount: 5,
      stock: 17,
      category: "كتب",
      image: "/images/book.jpg",
      rating: 4.8
    }
  ];

  useEffect(() => {
    // محاكاة جلب البيانات من API
    setProducts(mockProducts);
  }, []);

  // معالجة البحث والتصفية
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = () => {
    setCurrentProduct(null);
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setCurrentProduct(product);
    setShowModal(true);
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const productData = {
      id: currentProduct ? currentProduct.id : Math.max(...products.map(p => p.id)) + 1,
      name: formData.get('name'),
      description: formData.get('description'),
      price: parseFloat(formData.get('price')),
      discount: parseInt(formData.get('discount')),
      stock: parseInt(formData.get('stock')),
      category: formData.get('category'),
      image: formData.get('image') || (currentProduct ? currentProduct.image : '/images/default-product.jpg'),
      rating: currentProduct ? currentProduct.rating : 4.5
    };

    if (currentProduct) {
      setProducts(prev => prev.map(p => p.id === currentProduct.id ? productData : p));
    } else {
      setProducts(prev => [...prev, productData]);
    }

    setShowModal(false);
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-[#2C3333]">إدارة المنتجات</h1>
          <Button 
            variant="primary"
            onClick={handleAddProduct}
          >
            + إضافة منتج جديد
          </Button>
        </div>

        {/* أدوات البحث والتصفية */}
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

        {/* جدول المنتجات */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-[#E7F6F2]">
                <tr>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">الصورة</th>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">المنتج</th>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">الفئة</th>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">السعر</th>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">الخصم</th>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">المخزون</th>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">التقييم</th>
                  <th className="py-3 px-4 text-right text-[#395B64] font-medium">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map(product => (
                    <tr key={product.id} className="border-b hover:bg-[#F5F5F5]">
                      <td className="py-3 px-4">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-16 h-16 object-contain rounded-lg"
                        />
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="font-medium text-[#2C3333]">{product.name}</div>
                        <div className="text-sm text-[#395B64] mt-1">{product.description}</div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="bg-[#E7F6F2] text-[#395B64] px-3 py-1 rounded-full text-sm">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right text-[#2C3333] font-medium">
                        {product.price} ر.س
                      </td>
                      <td className="py-3 px-4 text-right">
                        {product.discount > 0 ? (
                          <span className="bg-[#395B64] text-white px-3 py-1 rounded-full text-sm">
                            {product.discount}%
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={product.stock < 10 ? 'text-red-500 font-medium' : 'text-green-500'}>
                          {product.stock} قطع
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end">
                          <span className="text-yellow-400 mr-1">{product.rating}</span>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end space-x-2">
                          <button 
                            onClick={() => handleEditProduct(product)}
                            className="text-[#395B64] hover:text-[#2C3333]"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-[#395B64]">
                      لا توجد منتجات مطابقة للبحث
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* النموذج المنبثق لإضافة/تعديل منتج */}
        {showModal && (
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
        )}
      </div>
    </AdminLayout>
  );
};

export default ProductsManagement;