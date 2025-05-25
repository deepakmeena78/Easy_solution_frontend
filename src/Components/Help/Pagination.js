import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ totalPages = 10, onPageChange, defaultPerPage = 10 }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = Number(searchParams.get("page")) || 1;
    const perPage = Number(searchParams.get("perpage")) || defaultPerPage;
    const pageLimit = 5;

    useEffect(() => {
        if (onPageChange) onPageChange(currentPage, perPage);
    }, [currentPage, perPage, onPageChange]);

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages) return;
        setSearchParams({ page, perpage: perPage });
    };

    const handlePerPageChange = (e) => {
        setSearchParams({ page: 1, perpage: e.target.value });
    };

    const startPage = Math.max(1, currentPage - Math.floor(pageLimit / 2));
    const endPage = Math.min(totalPages, startPage + pageLimit - 1);

    return (
        <div className="flex flex-col items-center space-y-2 p-4">
            <div className="flex space-x-2">
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="px-3 py-1 border rounded-md hover:bg-gray-200 disabled:opacity-50"
                    disabled={currentPage === 1}
                >
                    <ChevronLeft size={16} />
                </button>

                {Array.from({ length: endPage - startPage + 1 }, (_, index) => (
                    <button
                        key={startPage + index}
                        onClick={() => handlePageChange(startPage + index)}
                        className={`px-3 py-1 border rounded-md transition-all ${currentPage === startPage + index
                                ? "bg-blue-500 text-white"
                                : "hover:bg-gray-200"
                            }`}
                    >
                        {startPage + index}
                    </button>
                ))}

                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="px-3 py-1 border rounded-md hover:bg-gray-200 disabled:opacity-50"
                    disabled={currentPage === totalPages}
                >
                    <ChevronRight size={16} />
                </button>
            </div>
            <div>
                <label className="mr-2">Items per page:</label>
                <select value={perPage} onChange={handlePerPageChange} className="border rounded-md px-2 py-1">
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                </select>
            </div>
        </div>
    );
}
