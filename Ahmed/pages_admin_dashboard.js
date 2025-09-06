import AdminLayout from '@/layouts/AdminLayout';
import { OrderStats, RecentOrders, ProductManagement } from '@/components/admin';

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">لوحة تحكم المشرف</h1>
        
        <OrderStats />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <RecentOrders />
          <ProductManagement />
        </div>
      </div>
    </AdminLayout>
  );
}