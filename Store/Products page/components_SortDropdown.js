export default function SortDropdown({ value, onChange }) {
  const options = [
    { value: 'newest', label: 'الأحدث' },
    { value: 'lowest', label: 'السعر: من الأقل للأعلى' },
    { value: 'highest', label: 'السعر: من الأعلى للأقل' },
    { value: 'toprated', label: 'الأعلى تقييماً' }
  ];

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-white border border-[#A5C9CA] rounded-full py-3 px-6 pr-10 text-[#2C3333] focus:outline-none focus:border-[#395B64] w-full md:w-64"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center px-2 text-[#395B64]">
        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
}