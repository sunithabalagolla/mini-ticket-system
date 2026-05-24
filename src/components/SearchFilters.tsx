'use client';

import { useCallback, useRef } from 'react';

interface SearchFiltersProps {
  search: string;
  status: string;
  priority: string;
  onSearchChange: (v: string) => void;
  onStatusChange: (v: string) => void;
  onPriorityChange: (v: string) => void;
  onReset: () => void;
}

export default function SearchFilters({
  search,
  status,
  priority,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onReset,
}: SearchFiltersProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const hasFilters = search || status !== 'all' || priority !== 'all';

  const selectClass =
    'px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white';

  const debounced = useCallback(
    (() => {
      let timer: ReturnType<typeof setTimeout>;
      return (v: string) => {
        clearTimeout(timer);
        timer = setTimeout(() => onSearchChange(v), 300);
      };
    })(),
    [onSearchChange]
  );

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <div className="relative flex-1 min-w-48">
        <input
          ref={inputRef}
          type="text"
          defaultValue={search}
          onChange={(e) => debounced(e.target.value)}
          placeholder="Search tickets…"
          className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <svg
          className="absolute left-3 top-2.5 h-4 w-4 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
          />
        </svg>
      </div>

      <select value={status} onChange={(e) => onStatusChange(e.target.value)} className={selectClass}>
        <option value="all">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Closed">Closed</option>
      </select>

      <select value={priority} onChange={(e) => onPriorityChange(e.target.value)} className={selectClass}>
        <option value="all">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {hasFilters && (
        <button
          onClick={() => {
            onReset();
            if (inputRef.current) inputRef.current.value = '';
          }}
          className="text-sm text-slate-500 hover:text-slate-700 underline"
        >
          Reset
        </button>
      )}
    </div>
  );
}
