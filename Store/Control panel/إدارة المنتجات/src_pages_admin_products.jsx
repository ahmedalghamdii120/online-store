// src/pages/admin/products.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/layouts/AdminLayout';
import Button from '@/components/Button';
import ProductFilterBar from './components/ProductFilterBar';
import ProductsTable from './components/ProductsTable';
import ProductFormModal from './components/ProductFormModal';
import mockProducts from '@/data/mockProducts';

const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  
  const categories = ['الكل', 'إلكترونيات', 'أزياء', 'عطور', 'منزلية', 'ألعاب', 'كتب'];
  
  useEffect(() => {
    setProducts(mockProducts);
  }, []);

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

        <ProductFilterBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />

        <ProductsTable 
          products={filteredProducts}
          handleEditProduct={handleEditProduct}
          handleDeleteProduct={handleDeleteProduct}
        />

        <ProductFormModal 
          showModal={showModal}
          setShowModal={setShowModal}
          currentProduct={currentProduct}
          handleSaveProduct={handleSaveProduct}
        />
      </div>
    </AdminLayout>
  );
};

export default ProductsManagement;