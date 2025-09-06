import { useState } from 'react';
import { format } from 'date-fns';
import { arSA } from 'date-fns/locale';
import Button from '../Button';

const OrderManagement = () => {
  // بيانات وهمية للطلبات
  const [orders, setOrders] = useState([
    {
      id: 'ORD-2023-001',
      customer: 'أحمد محمد',
      date: new Date(2023, 9, 15),
      amount: 350.75,
      status: 'completed',
      items: 3
    },
    {
      id: 'ORD-2023-002',
      customer: 'سارة علي',
      date: new Date(2023, 9, 16),
      amount: 120.50,
      status: 'pending',
      items: 2
    },
    {
      id: 'ORD-2023-003',
      customer: 'خالد عبدالله',
      date: new Date(2023, 9, 17),
      amount: 89.99,
      status: 'processing',
      items: 1
    },
    {
      id: 'ORD-2023-004',
      customer: 'نورة حسن',
      date: new Date(2023, 9, 18),
      amount: 210.25,
      status: 'shipped',
      items: 4
    },
    {
      id: 'ORD-2023-005',
      customer: 'فهد سعيد',
      date: new Date(2023, 9, 19),
      amount: 450.00,
      status: 'cancelled',
      items: 5
    }
  ]);

  // حالات التصفية
  const [filters, setFilters] = useState({
    status: 'all',
    dateRange: 'all',
    search: ''
  });

  // تحديث حالة الطلب
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? {...order, status: newStatus} : order
    ));
  };

  // تصفية الطلبات
  const filteredOrders = orders.filter(order => {
    const matchesStatus = filters.status === 'all' || order.status === filters.status;
    const matchesSearch = order.id.includes(filters.search) || 
                          order.customer.includes(filters.search);
    
    // يمكن إضافة المزيد من شروط التصفية حسب الحاجة
    
    return matchesStatus && matchesSearch;
  });

  // إحصائيات الطلبات
  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    completed: orders.filter(o => o.status === 'completed').length,
    revenue: orders.reduce((sum, order) => sum + (order.status === 'completed' ? order.amount : 0), 0)
  };

  // ألوان الحالات
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-indigo-100 text-indigo-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  // نصوص الحالات
  const statusTexts = {
    pending: 'معلق',
    processing: 'قيد المعالجة',
    shipped: 'تم الشحن',
    completed: 'مكتمل',
    cancelled: 'ملغى'
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-2xl font-bold">إدارة الطلبات</h2>
        
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث برقم الطلب أو اسم العميل..."
              className="border border-gray-300 rounded-lg py-2 px-4 w-full md:w-64"
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5 absolute right-3 top-2.5 text-gray-400" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <select 
            className="border border-gray-300 rounded-lg py-2 px-4"
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="all">جميع الحالات</option>
            <option value="pending">معلق</option>
            <option value="processing">قيد المعالجة</option>
            <option value="shipped">تم الشحن</option>
            <option value="completed">مكتمل</option>
            <option value="cancelled">ملغى</option>
          </select>
        </div>
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-[#E7F6F2] p-4 rounded-lg">
          <p className="text-gray-600">إجمالي الطلبات</p>
          <p className="text-2xl font-bold">{orderStats.total}</p>
        </div>
        <div className="bg-[#FEF6E6] p-4 rounded-lg">
          <p className="text-gray-600">طلبات معلقة</p>
          <p className="text-2xl font-bold">{orderStats.pending}</p>
        </div>
        <div className="bg-[#E6F4F1] p-4 rounded-lg">
          <p className="text-gray-600">طلبات مكتملة</p>
          <p className="text-2xl font-bold">{orderStats.completed}</p>
        </div>
        <div className="bg-[#EBF5FF] p-4 rounded-lg">
          <p className="text-gray-600">إجمالي الإيرادات</p>
          <p className="text-2xl font-bold">{orderStats.revenue.toFixed(2)} ر.س</p>
        </div>
      </div>

      {/* جدول الطلبات */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">رقم الطلب</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">العميل</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">التاريخ</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">المنتجات</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">المبلغ</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الحالة</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customer}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {format(order.date, 'dd MMM yyyy', { locale: arSA })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.items} منتج</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{order.amount.toFixed(2)} ر.س</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[order.status]}`}>
                    {statusTexts[order.status]}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex justify-end space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        // يمكن فتح تفاصيل الطلب في صفحة جديدة
                      }}
                    >
                      تفاصيل
                    </Button>
                    {order.status === 'pending' && (
                      <Button 
                        variant="primary" 
                        size="sm"
                        onClick={() => updateOrderStatus(order.id, 'processing')}
                      >
                        بدء المعالجة
                      </Button>
                    )}
                    {order.status === 'processing' && (
                      <Button 
                        variant="primary" 
                        size="sm"
                        onClick={() => updateOrderStatus(order.id, 'shipped')}
                      >
                        تم الشحن
                      </Button>
                    )}
                    {order.status === 'shipped' && (
                      <Button 
                        variant="primary" 
                        size="sm"
                        onClick={() => updateOrderStatus(order.id, 'completed')}
                      >
                        تم التسليم
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-10">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-16 w-16 mx-auto text-gray-400" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900">لا توجد طلبات</h3>
          <p className="mt-1 text-gray-500">لم يتم العثور على طلبات تطابق معايير البحث</p>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;