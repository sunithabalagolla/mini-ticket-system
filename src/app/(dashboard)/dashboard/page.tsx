'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import StatsCard from '@/components/StatsCard';
import TicketCard from '@/components/TicketCard';
import ErrorState from '@/components/ErrorState';
import type { DashboardStats, Ticket } from '@/types';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recent, setRecent] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, ticketsRes] = await Promise.all([
        fetch('/api/tickets/stats'),
        fetch('/api/tickets?limit=5'),
      ]);

      if (!statsRes.ok) throw new Error('Failed to load stats');
      if (!ticketsRes.ok) throw new Error('Failed to load tickets');

      const statsData = await statsRes.json();
      const ticketsData = await ticketsRes.json();

      setStats(statsData);
      setRecent(ticketsData.tickets ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-3 border-indigo-600 border-t-transparent animate-spin" />
          <p className="text-slate-500 text-sm">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={fetchData} />;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Overview of all support tickets</p>
        </div>
        <Link
          href="/tickets/new"
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          + New Ticket
        </Link>
      </div>

      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Total Tickets" value={stats.total} color="indigo" icon="🎫" />
          <StatsCard label="Open" value={stats.open} color="blue" icon="📬" />
          <StatsCard label="In Progress" value={stats.inProgress} color="amber" icon="⚙️" />
          <StatsCard label="Closed" value={stats.closed} color="green" icon="✅" />
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-800">Recent Tickets</h2>
          <Link href="/tickets" className="text-sm text-indigo-600 hover:underline font-medium">
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-slate-500 text-sm">No tickets yet.</p>
            <Link
              href="/tickets/new"
              className="inline-block mt-3 text-sm text-indigo-600 hover:underline font-medium"
            >
              Create your first ticket
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recent.map((t) => (
              <TicketCard key={t._id} ticket={t} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
