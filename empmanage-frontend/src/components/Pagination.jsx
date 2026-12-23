import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight
} from 'lucide-react';


function Pagination({
    page,
    size,
    totalPages,
    totalElements,
    onPageChange,
    onSizeChange,
    loading = false
}) {

    const firstRecord = totalElements === 0
        ? 0
        : page * size + 1;

    const lastRecord = Math.min(
        (page + 1) * size,
        totalElements
    );

    const isFirst = page === 0;

    const isLast = totalPages === 0 ||
        page >= totalPages - 1;


    return (

        <div className="employee-pagination">

            <div className="pagination-info">

                Showing {firstRecord}–{lastRecord} of{' '}
                {totalElements} employees

            </div>


            <div className="pagination-controls">

                <div className="pagination-size">

                    <label htmlFor="page-size">
                        Rows per page:
                    </label>

                    <select
                        id="page-size"
                        value={size}
                        disabled={loading}
                        onChange={(e) =>
                            onSizeChange(Number(e.target.value))
                        }
                    >

                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>

                    </select>

                </div>


                <div className="pagination-buttons">

                    <button
                        type="button"
                        title="First page"
                        aria-label="First page"
                        disabled={isFirst || loading}
                        onClick={() => onPageChange(0)}
                    >

                        <ChevronsLeft size={17} />

                    </button>


                    <button
                        type="button"
                        title="Previous page"
                        aria-label="Previous page"
                        disabled={isFirst || loading}
                        onClick={() => onPageChange(page - 1)}
                    >

                        <ChevronLeft size={17} />

                    </button>


                    <span className="pagination-current">

                        {totalPages === 0 ? 0 : page + 1}
                        {' / '}
                        {totalPages}

                    </span>


                    <button
                        type="button"
                        title="Next page"
                        aria-label="Next page"
                        disabled={isLast || loading}
                        onClick={() => onPageChange(page + 1)}
                    >

                        <ChevronRight size={17} />

                    </button>


                    <button
                        type="button"
                        title="Last page"
                        aria-label="Last page"
                        disabled={isLast || loading}
                        onClick={() =>
                            onPageChange(totalPages - 1)
                        }
                    >

                        <ChevronsRight size={17} />

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Pagination;