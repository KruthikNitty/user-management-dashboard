export default function Pagination({ page, totalPages, limit, onPageChange, onLimitChange }) {
  function handleLimitChange(e) {
    onLimitChange(Number(e.target.value));
    onPageChange(1);
  }

  return (
    <div className="pagination">
      <select value={limit} onChange={handleLimitChange} aria-label="Results per page">
        {[10, 25, 50, 100].map((n) => (
          <option key={n} value={n}>
            {n} / page
          </option>
        ))}
      </select>
      <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        Prev
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
