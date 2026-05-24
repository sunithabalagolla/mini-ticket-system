'use client';

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, total, limit, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
    if (totalPages <= 7) return i + 1;
    if (page <= 4) return i + 1;
    if (page >= totalPages - 3) return totalPages - 6 + i;
    return page - 3 + i;
  });

  const btnBase =
    'h-8 min-w-8 px-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center';
  const btnNormal = `${btnBase} text-slate-600 hover:bg-slate-100`;
  const btnActive = `${btnBase} bg-indigo-600 text-white`;
  const btnDisabled = `${btnBase} text-slate-300 cursor-not-allowed`;

  return (
    <div className="flex items-center justify-between pt-4">
      <p className="text-sm text-slate-500">
        Showing {from}–{to} of {total}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          className={page <= 1 ? btnDisabled : btnNormal}
          aria-label="Previous page"
        >
          ←
        </button>
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={p === page ? btnActive : btnNormal}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
          className={page >= totalPages ? btnDisabled : btnNormal}
          aria-label="Next page"
        >
          →
        </button>
      </div>
    </div>
  );
}
