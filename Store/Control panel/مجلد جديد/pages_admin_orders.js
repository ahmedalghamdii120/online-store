import AdminLayout from '@/layouts/AdminLayout';
import OrderManagement from '@/components/admin/OrderManagement';

export default function OrderManagementPage() {
  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">إدارة الطلبات</h1>
        <OrderManagement />
      </div>
    </AdminLayout>
  );
}