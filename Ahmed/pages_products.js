import { useState } from 'react';
import { ProductCard, Pagination, FilterSidebar } from '@/components';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 1000,
    sort: 'newest'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // استدعاء API لجلب المنتجات (سيتم تنفيذه لاحقاً)
  
  return (
    <div className="bg-[#E7F6F2] min-h-screen">
      <Header />
      <div className="container mx-auto py-8 flex">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        
        <div className="flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
              />
            ))}
          </div>
          
          <Pagination 
            currentPage={currentPage}
            totalPages={Math.ceil(products.length / productsPerPage)}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}