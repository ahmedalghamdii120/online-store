export default function CategoryFilters({ categories }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
      {categories.map(category => (
        <a 
          key={category.id}
          href={`/products?category=${category.name}`}
          className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition hover:border-[#A5C9CA] border-2 border-transparent"
        >
          <div className="text-3xl mb-3">{category.icon}</div>
          <h3 className="font-bold text-[#2C3333] mb-1">{category.name}</h3>
          <p className="text-sm text-[#395B64]">{category.count} منتج</p>
        </a>
      ))}
    </div>
  );
}