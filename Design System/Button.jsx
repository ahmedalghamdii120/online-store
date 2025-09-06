const Button = ({ children, variant = 'primary', ...props }) => {
  const baseClasses = "px-6 py-2 rounded-full font-medium transition-all";
  
  const variants = {
    primary: "bg-[#395B64] text-[#E7F6F2] hover:bg-[#2C3333]",
    secondary: "bg-[#A5C9CA] text-[#2C3333] hover:bg-[#395B64] hover:text-[#E7F6F2]",
    outline: "border-2 border-[#395B64] text-[#395B64] hover:bg-[#395B64] hover:text-[#E7F6F2]"
  };
  
  return (
    <button className={`${baseClasses} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
};