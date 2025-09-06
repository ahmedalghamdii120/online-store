import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setSubmitted(true);
      setEmail('');
    }, 1000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
      <h2 className="text-2xl font-bold text-[#2C3333] mb-2">اشترك في نشرتنا البريدية</h2>
      <p className="text-[#395B64] mb-6">كن أول من يعرف عن العروض الجديدة والمنتجات الحصرية</p>
      
      {submitted ? (
        <div className="bg-green-100 text-green-700 py-3 px-6 rounded-full inline-block">
          شكراً للاشتراك! تم إرسال تأكيد إلى بريدك الإلكتروني.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="بريدك الإلكتروني"
            className="flex-grow border-2 border-[#A5C9CA] rounded-full px-6 py-3 focus:outline-none focus:border-[#395B64]"
            required
          />
          <button 
            type="submit"
            className="bg-[#395B64] hover:bg-[#2C3333] text-white px-8 py-3 rounded-full font-bold transition whitespace-nowrap"
          >
            اشتراك
          </button>
        </form>
      )}
    </div>
  );
}