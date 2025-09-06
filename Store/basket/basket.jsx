// pages/cart.js
import React, { useContext, useState } from 'react';
import { CartContext } from '@/context_CartContext';
import Header from '@/components_Header';
import Footer from '@/components/Footer';

const CartPage = () => {
  const { cart, total, updateQuantity, removeFromCart } = useContext(CartContext);
  const [shippingOption, setShippingOption] = useState('standard');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // تكلفة الشحن حسب الخيار
  const shippingCost = shippingOption === 'express' ? 30 : shippingOption === 'standard' ? 15 : 0;
  
  // الخصم
  const discountAmount = discount > 0 ? total * (discount / 100) : 0;
  
  // الإجمالي النهائي
  const grandTotal = total + shippingCost - discountAmount;

  // تطبيق كود الخصم
  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE10') {
      setDiscount(10);
    } else if (couponCode.toUpperCase() === 'SAVE20') {
      setDiscount(20);
    } else {
      setDiscount(0);
      alert('كود الخصم غير صحيح');
    }
  };

  return (
    <div className="bg-[#E7F6F2] min-h-screen flex flex-col">
      <Header />
      
      <main className="container mx-auto px-4 py-8 flex-grow">
        <h1 className="text-3xl font-bold text-[#2C3333] mb-8 text-center">سلة التسوق</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="text-5xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold text-[#2C3333] mb-4">سلة التسوق فارغة</h2>
            <p className="text-[#395B64] mb-6">ابدأ التسوق الآن وأضف بعض المنتجات إلى سلة التسوق الخاصة بك</p>
            <a 
              href="/products" 
              className="inline-block bg-[#395B64] text-white px-8 py-3 rounded-full font-medium hover:bg-[#2C3333] transition-colors"
            >
              تصفح المنتجات
            </a>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* قائمة المنتجات */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="hidden md:grid grid-cols-12 bg-[#2C3333] text-[#E7F6F2] p-4 font-semibold">
                  <div className="col-span-5">المنتج</div>
                  <div className="col-span-2 text-center">السعر</div>
                  <div className="col-span-3 text-center">الكمية</div>
                  <div className="col-span-2 text-center">الإجمالي</div>
                </div>
                
                <div className="divide-y divide-gray-200">
                  {cart.map(item => (
                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 p-4 items-center">
                      <div className="col-span-5 flex items-center">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                        <div className="ml-4">
                          <h3 className="font-medium text-[#2C3333]">{item.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 text-sm mt-1 hover:text-red-700"
                          >
                            إزالة
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-span-2 text-center my-4 md:my-0">
                        <span className="font-medium text-[#395B64]">{item.price.toFixed(2)} ر.س</span>
                      </div>
                      
                      <div className="col-span-3 flex justify-center my-4 md:my-0">
                        <div className="flex items-center border border-gray-300 rounded-full">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 flex items-center justify-center text-lg hover:bg-gray-100 rounded-l-full"
                          >
                            -
                          </button>
                          <span className="px-4">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center text-lg hover:bg-gray-100 rounded-r-full"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-span-2 text-center font-semibold text-[#2C3333]">
                        {(item.price * item.quantity).toFixed(2)} ر.س
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* كوبون الخصم */}
              <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
                <h3 className="font-semibold text-lg text-[#2C3333] mb-3">كوبون الخصم</h3>
                <div className="flex">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="أدخل كود الخصم"
                    className="flex-grow border border-gray-300 rounded-l-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#395B64]"
                  />
                  <button 
                    onClick={applyCoupon}
                    className="bg-[#A5C9CA] text-[#2C3333] px-6 rounded-r-full font-medium hover:bg-[#395B64] hover:text-[#E7F6F2] transition-colors"
                  >
                    تطبيق
                  </button>
                </div>
              </div>
            </div>
            
            {/* ملخص الطلب */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                <h2 className="text-xl font-bold text-[#2C3333] mb-4">ملخص الطلب</h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>المجموع الفرعي</span>
                    <span>{total.toFixed(2)} ر.س</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>الخصم</span>
                    <span className="text-green-600">-{discountAmount.toFixed(2)} ر.س</span>
                  </div>
                  
                  <div className="pt-3">
                    <h3 className="font-medium mb-2">طريقة الشحن</h3>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingOption === 'standard'}
                          onChange={() => setShippingOption('standard')}
                          className="text-[#395B64]"
                        />
                        <div className="flex-grow">
                          <span className="font-medium">الشحن العادي</span>
                          <p className="text-sm text-gray-600">توصيل خلال 3-5 أيام عمل</p>
                        </div>
                        <span>15.00 ر.س</span>
                      </label>
                      
                      <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingOption === 'express'}
                          onChange={() => setShippingOption('express')}
                          className="text-[#395B64]"
                        />
                        <div className="flex-grow">
                          <span className="font-medium">الشحن السريع</span>
                          <p className="text-sm text-gray-600">توصيل خلال 24 ساعة</p>
                        </div>
                        <span>30.00 ر.س</span>
                      </label>
                      
                      <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingOption === 'pickup'}
                          onChange={() => setShippingOption('pickup')}
                          className="text-[#395B64]"
                        />
                        <div className="flex-grow">
                          <span className="font-medium">استلام من المتجر</span>
                          <p className="text-sm text-gray-600">استلام مجاني من الفرع الرئيسي</p>
                        </div>
                        <span>مجاناً</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-300 pt-4 mt-4">
                    <div className="flex justify-between font-bold text-lg">
                      <span>الإجمالي</span>
                      <span>{grandTotal.toFixed(2)} ر.س</span>
                    </div>
                  </div>
                </div>
                
                <button className="w-full bg-[#395B64] text-white py-3 rounded-full mt-6 font-medium hover:bg-[#2C3333] transition-colors">
                  اتمام الشراء
                </button>
                
                <button className="w-full border border-[#395B64] text-[#395B64] py-3 rounded-full mt-3 font-medium hover:bg-[#395B64] hover:text-white transition-colors">
                  مواصلة التسوق
                </button>
                
                <div className="mt-6 p-4 bg-[#F9F9F9] rounded-lg text-sm">
                  <p className="flex items-start mb-2">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>ضمان استرداد الأموال خلال 14 يومًا</span>
                  </p>
                  <p className="flex items-start mb-2">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>شحن مجاني للطلبات فوق 200 ر.س</span>
                  </p>
                  <p className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>دعم فني متاح على مدار الساعة</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default CartPage;