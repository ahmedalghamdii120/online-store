export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "محمد السعيد",
      role: "عميل دائم",
      content: "تجربة تسوق رائعة! المنتجات ذات جودة عالية والتوصيل سريع. أنصح الجميع بالتسوق من متجر أحمد.",
      avatar: "/images/avatar1.jpg",
      rating: 5
    },
    {
      id: 2,
      name: "نورة عبدالله",
      role: "عميلة لأول مرة",
      content: "خدمة العملاء ممتازة وساعدتني في اختيار الهدية المثالية. شكراً لفريق المتجر!",
      avatar: "/images/avatar2.jpg",
      rating: 4
    },
    {
      id: 3,
      name: "خالد الرشيد",
      role: "عميل منتظم",
      content: "الأسعار منافسة والعروض مميزة. أصبح متجر أحمد وجهتي الأولى للتسوق الإلكتروني.",
      avatar: "/images/avatar3.jpg",
      rating: 5
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map(testimonial => (
        <div key={testimonial.id} className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center mb-4">
            <img 
              src={testimonial.avatar} 
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="ml-4">
              <h4 className="font-bold text-[#2C3333]">{testimonial.name}</h4>
              <p className="text-sm text-[#395B64]">{testimonial.role}</p>
            </div>
          </div>
          
          <div className="mb-4">
            {[...Array(5)].map((_, i) => (
              <svg 
                key={i}
                xmlns="http://www.w3.org/2000/svg" 
                className={`h-5 w-5 inline ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          
          <p className="text-[#2C3333]">"{testimonial.content}"</p>
        </div>
      ))}
    </div>
  );
}