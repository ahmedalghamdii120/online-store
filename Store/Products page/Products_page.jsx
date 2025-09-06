import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FilterSidebar, ProductCard, Pagination, SortDropdown } from '@/components';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 5000,
    rating: 0,
    sort: 'newest'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // محاكاة جلب البيانات من API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // بيانات وهمية للمنتجات (يتم جلبها من API في الواقع)
        const mockProducts = Array.from({ length: 48 }, (_, i) => ({
          id: i + 1,
          name: `منتج ${i + 1}`,
          price: Math.floor(Math.random() * 1000) + 100,
          discount: i % 4 === 0 ? Math.floor(Math.random() * 40) + 10 : 0,
          image: `/images/product-${(i % 6) + 1}.jpg`,
          rating: Math.floor(Math.random() * 5) + 1,
          category: ['إلكترونيات', 'أزياء', 'منزلية', 'عطور', 'ألعاب', 'كتب'][i % 6],
          createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)),
          isNew: i % 5 === 0,
          isFeatured: i % 7 === 0
        }));

        // فئات وهمية
        const mockCategories = [
          { id: 1, name: "إلكترونيات", count: 24 },
          { id: 2, name: "أزياء", count: 18 },
          { id: 3, name: "منزلية", count: 15 },
          { id: 4, name: "عطور", count: 12 },
          { id: 5, name: "ألعاب", count: 9 },
          { id: 6, name: "كتب", count: 7 }
        ];

        setProducts(mockProducts);
        setCategories(mockCategories);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // تطبيق الفلاتر والترتيب
  useEffect(() => {
    if (products.length === 0) return;

    let result = [...products];

    // تطبيق فلتر الفئة
    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }

    // تطبيق فلتر السعر
    result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);

    // تطبيق فلتر التقييم
    if (filters.rating > 0) {
      result = result.filter(p => p.rating >= filters.rating);
    }

    // تطبيق الترتيب
    switch (filters.sort) {
      case 'lowest':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'highest':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'toprated':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.createdAt - a.createdAt);
        break;
      default:
        break;
    }

    setFilteredProducts(result);
    setCurrentPage(1); // العودة للصفحة الأولى عند تغيير الفلتر
  }, [filters, products]);

  // معالجة تغيير الفلتر
  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  // معالجة تغيير الصفحة
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // المنتجات الحالية للصفحة الحالية
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E7F6F2]">
        <div className="text-[#2C3333] text-xl">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#E7F6F2] min-h-screen">
      <Header />
      
      <div className="container mx-auto py-8 px-4">
        {/* العنوان والترتيب */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#2C3333]">جميع المنتجات</h1>
            <p className="text-[#395B64] mt-2">
              {filteredProducts.length} منتج{filteredProducts.length !== 1 ? 'ات' : ''}
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center">
            <span className="mr-3 text-[#2C3333]">ترتيب حسب:</span>
            <SortDropdown 
              value={filters.sort}
              onChange={(value) => handleFilterChange({ sort: value })}
            />
          </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* الشريط الجانبي للتصفية */}
          <div className="lg:w-1/4">
            <FilterSidebar 
              categories={categories} 
              filters={filters} 
              onFilterChange={handleFilterChange} 
              productCount={filteredProducts.length}
            />
          </div>
          
          {/* قائمة المنتجات */}
          <div className="lg:w-3/4">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-5xl mb-4">😢</div>
                <h3 className="text-xl font-bold text-[#2C3333] mb-2">لم نعثر على منتجات تطابق معايير البحث</h3>
                <p className="text-[#395B64] mb-6">
                  جرب تعديل الفلاتر أو إعادة تعيينها لرؤية المزيد من المنتجات
                </p>
                <button 
                  onClick={() => setFilters({
                    category: '',
                    minPrice: 0,
                    maxPrice: 5000,
                    rating: 0,
                    sort: 'newest'
                  })}
                  className="bg-[#A5C9CA] hover:bg-[#395B64] text-[#2C3333] hover:text-white px-6 py-3 rounded-full font-bold transition"
                >
                  إعادة تعيين الفلاتر
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                
                {totalPages > 1 && (
                  <div className="mt-12">
                    <Pagination 
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={paginate}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}