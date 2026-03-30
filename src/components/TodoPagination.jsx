
export default function TodoPagination({
  currentPage,
  totalPages,
  goToPreviousPage,
  goToNextPage
}) {
  
  return (
    <div className="flex items-center justify-center gap-4 mt-6">
      <button
        onClick={goToPreviousPage}
        disabled={currentPage === 1}
        className={`font-sm py-2.5 px-3.5 min-w-20 text-sm rounded-lg border transition-all duration-300 ease-in-out ${
          currentPage === 1
            ? "bg-gray-300 text-gray-500 hover:text-gray-500 border-gray-300 hover:border-gray-300 cursor-not-allowed"
            : "bg-white text-[#232222] border-[#ddd] hover:bg-[#232222] hover:border-[#232222] hover:text-white cursor-pointer"
        }`}
      >
        Previous
      </button>

      <span className="text-gray-700">
        Page <b>{currentPage}</b> of <b>{totalPages}</b>
      </span>

      <button
        onClick={goToNextPage}
        disabled={currentPage === totalPages}
        className={`font-sm py-2.5 px-3.5 min-w-20 text-sm rounded-lg border transition-all duration-300 ease-in-out ${
          currentPage === totalPages
            ? "bg-gray-300 text-gray-500 hover:text-gray-500 border-gray-300 hover:border-gray-300 cursor-not-allowed"
            : "bg-white text-[#232222] border-[#ddd] hover:bg-[#232222] hover:text-white hover:border-[#232222] cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  )
}