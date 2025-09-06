// src/pages/admin/components/ProductsTable.jsx
import React from 'react';

const ProductsTable = ({ 
  products, 
  handleEditProduct, 
  handleDeleteProduct 
}) => {
  return (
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
            {products.length > 0 ? (
              products.map(product => (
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
  );
};

export default ProductsTable;