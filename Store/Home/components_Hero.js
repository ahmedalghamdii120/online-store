export default function Hero({ title, subtitle, cta, image }) {
  return (
    <div className="relative h-[70vh] overflow-hidden">
      {/* صورة الخلفية */}
      <div className="absolute inset-0 z-0">
        <img 
          src={image} 
          alt="خلفية متجر أحمد"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3333]/80 to-[#395B64]/50"></div>
      </div>
      
      {/* المحتوى */}
      <div className="container mx-auto relative z-10 h-full flex items-center px-4">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{title}</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">{subtitle}</p>
          <button className="bg-[#A5C9CA] text-[#2C3333] hover:bg-white px-8 py-4 rounded-full font-bold text-lg transition">
            {cta}
          </button>
        </div>
      </div>
    </div>
  );
}