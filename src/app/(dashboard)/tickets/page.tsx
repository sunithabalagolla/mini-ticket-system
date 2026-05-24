'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import TicketCard from '@/components/TicketCard';
import SearchFilters from '@/components/SearchFilters';
import Pagination from '@/components/Pagination';
import ErrorState from '@/components/ErrorState';
import type { Ticket } from '@/types';

const LIMIT = 10;

type FetchState = 'loading' | 'error' | 'empty' | 'done';

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const [fetchState, setFetchState] = useState<FetchState>('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [slowWarning, setSlowWarning] = useState(false);

  const slowTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const fetchTickets = useCallback(async (p: number, s: string, st: string, pr: string) => {
    setFetchState('loading');
    setErrorMsg('');
    setSlowWarning(false);

    slowTimer.current = setTimeout(() => setSlowWarning(true), 2000);

    try {
      const params = new URLSearchParams({ page: String(p), limit: String(LIMIT) });
      if (s) params.set('search', s);
      if (st !== 'all') params.set('status', st);
      if (pr !== 'all') params.set('priority', pr);

      const res = await fetch(`/api/tickets?${params}`);
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to load tickets');
        setFetchState('error');
        return;
      }

      setTickets(data.tickets ?? []);
      setTotal(data.total ?? 0);
      setTotalPages(data.totalPages ?? 0);
      setFetchState(data.tickets?.length === 0 ? 'empty' : 'done');
    } catch {
      setErrorMsg('Network error. The server may be unreachable.');
      setFetchState('error');
    } finally {
      clearTimeout(slowTimer.current);
      setSlowWarning(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets(page, search, status, priority);
  }, [fetchTickets, page, search, status, priority]);

  function handleSearchChange(v: string) {
    setSearch(v);
    setPage(1);
  }
  function handleStatusChange(v: string) {
    setStatus(v);
    setPage(1);
  }
  function handlePriorityChange(v: string) {
    setPriority(v);
    setPage(1);
  }
  function handleReset() {
    setSearch('');
    setStatus('all');
    setPriority('all');
    setPage(1);
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this ticket? This cannot be undone.')) return;
    await fetch(`/api/tickets/${id}`, { method: 'DELETE' });
    fetchTickets(page, search, status, priority);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tickets</h1>
          {fetchState === 'done' && (
            <p className="text-slate-500 text-sm mt-1">{total} ticket{total !== 1 ? 's' : ''} found</p>
          )}
        </div>
        <Link
          href="/tickets/new"
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          + New Ticket
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <SearchFilters
          search={search}
          status={status}
          priority={priority}
          onSearchChange={handleSearchChange}
          onStatusChange={handleStatusChange}
          onPriorityChange={handlePriorityChange}
          onReset={handleReset}
        />
      </div>

      {fetchState === 'loading' && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="h-8 w-8 rounded-full border-3 border-indigo-600 border-t-transparent animate-spin" />
          {slowWarning && (
            <div className="text-center">
              <p className="text-slate-500 text-sm font-medium">This is taking longer than usual…</p>
              <p className="text-slate-400 text-xs mt-1">The server might be under heavy load. Please wait.</p>
            </div>
          )}
        </div>
      )}

      {fetchState === 'error' && (
        <ErrorState
          message={errorMsg}
          onRetry={() => fetchTickets(page, search, status, priority)}
        />
      )}

      {fetchState === 'empty' && (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-slate-200">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-slate-800 mb-1">No tickets found</h3>
          <p className="text-slate-500 text-sm mb-5">
            {search || status !== 'all' || priority !== 'all'
              ? 'Try adjusting your filters.'
              : 'Create your first ticket to get started.'}
          </p>
          <Link
            href="/tickets/new"
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Create Ticket
          </Link>
        </div>
      )}

      {fetchState === 'done' && (
        <>
          <div className="space-y-3">
            {tickets.map((t) => (
              <TicketCard key={t._id} ticket={t} onDelete={handleDelete} />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            limit={LIMIT}
            onChange={setPage}
          />
        </>
      )}
    </div>
  );
}
