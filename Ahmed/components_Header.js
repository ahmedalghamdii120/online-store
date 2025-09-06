import { useState } from 'react';
import { CartIcon, UserIcon, SearchIcon } from '@/icons';

export default function Header() {
  const [search, setSearch] = useState('');
  
  return (
    <header className="bg-[#2C3333] text-[#E7F6F2] p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold">متجر أحمد</h1>
          <nav className="hidden md:flex ml-10 space-x-6">
            <a href="/" className="hover:text-[#A5C9CA]">الرئيسية</a>
            <a href="/products" className="hover:text-[#A5C9CA]">المنتجات</a>
            <a href="/offers" className="hover:text-[#A5C9CA]">العروض</a>
            <a href="/about" className="hover:text-[#A5C9CA]">عن المتجر</a>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="bg-[#395B64] rounded-full py-2 px-4 text-white placeholder-[#A5C9CA] w-40 md:w-64"
            />
            <SearchIcon className="absolute right-3 top-2.5 text-[#A5C9CA]" />
          </div>
          
          <button className="relative p-2">
            <CartIcon />
            <span className="absolute -top-1 -right-1 bg-[#A5C9CA] text-[#2C3333] rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
          </button>
          
          <button className="p-2">
            <UserIcon />
          </button>
        </div>
      </div>
    </header>
  );
}