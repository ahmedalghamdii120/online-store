export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = [];
  
  // تحديد الصفحات التي ستظهر (مع مراعاة أن لا تزيد عن 5 صفحات)
  let startPage, endPage;
  if (totalPages <= 5) {
    startPage = 1;
    endPage = totalPages;
  } else {
    if (currentPage <= 3) {
      startPage = 1;
      endPage = 5;
    } else if (currentPage + 2 >= totalPages) {
      startPage = totalPages - 4;
      endPage = totalPages;
    } else {
      startPage = currentPage - 2;
      endPage = currentPage + 2;
    }
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center">
      <nav className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`p-2 rounded-full ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#A5C9CA]'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#395B64]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        {startPage > 1 && (
          <>
            <button
              onClick={() => onPageChange(1)}
              className={`w-10 h-10 rounded-full ${1 === currentPage ? 'bg-[#395B64] text-white' : 'hover:bg-[#A5C9CA]'}`}
            >
              1
            </button>
            <span className="px-2">...</span>
          </>
        )}
        
        {pages.map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-10 h-10 rounded-full ${page === currentPage ? 'bg-[#395B64] text-white' : 'hover:bg-[#A5C9CA]'}`}
          >
            {page}
          </button>
        ))}
        
        {endPage < totalPages && (
          <>
            <span className="px-2">...</span>
            <button
              onClick={() => onPageChange(totalPages)}
              className={`w-10 h-10 rounded-full ${totalPages === currentPage ? 'bg-[#395B64] text-white' : 'hover:bg-[#A5C9CA]'}`}
            >
              {totalPages}
            </button>
          </>
        )}
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`p-2 rounded-full ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#A5C9CA]'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#395B64]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
    </div>
  );
}