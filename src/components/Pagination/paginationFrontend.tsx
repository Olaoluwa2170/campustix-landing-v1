/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";


const PaginationFrontend = ({
  data = [],
  itemsPerPage = 10,
  renderItem,
}: {
  data: any[];
  itemsPerPage?: number;
  renderItem: (item: any, index: number) => JSX.Element;
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const paginatedItems = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

const goToPage = (page: number): void => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
};

  return (
    <div className="w-full space-y-4">
      <div className="grid gap-2">
        {paginatedItems.map((item, index) => renderItem(item, index))}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => goToPage(i + 1)}
            className={`px-3 py-1 border rounded ${
              currentPage === i + 1 ? "bg-gray-800 text-white" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PaginationFrontend;
