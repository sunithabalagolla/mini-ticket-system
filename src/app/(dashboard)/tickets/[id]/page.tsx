'use client';

import { useEffect, useState, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ActivityTimeline from '@/components/ActivityTimeline';
import ErrorState from '@/components/ErrorState';
import type { Ticket } from '@/types';

const priorityStyles: Record<string, string> = {
  Low: 'bg-green-100 text-green-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-red-100 text-red-700',
};
const statusStyles: Record<string, string> = {
  Open: 'bg-blue-100 text-blue-700',
  'In Progress': 'bg-yellow-100 text-yellow-700',
  Closed: 'bg-green-100 text-green-700',
};

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comment, setComment] = useState('');
  const [addingComment, setAddingComment] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchTicket = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/tickets/${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load ticket');
      setTicket(data.ticket);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load ticket');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTicket();
  }, [fetchTicket]);

  async function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!comment.trim()) return;
    setAddingComment(true);
    try {
      const res = await fetch(`/api/tickets/${id}/activity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: comment.trim() }),
      });
      if (res.ok) {
        setComment('');
        fetchTicket();
      }
    } finally {
      setAddingComment(false);
    }
  }

  async function handleDelete() {
    if (!confirm('Delete this ticket permanently?')) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/tickets/${id}`, { method: 'DELETE' });
      if (res.ok) {
        router.push('/tickets');
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 rounded-full border-3 border-indigo-600 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (error || !ticket) {
    return <ErrorState message={error || 'Ticket not found'} onRetry={fetchTicket} />;
  }

  const created = new Date(ticket.createdAt).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/tickets" className="text-sm text-slate-500 hover:text-slate-700">
          ← Tickets
        </Link>
        <span className="text-slate-300">/</span>
        <span className="text-sm text-slate-500 font-mono">#{ticket._id.slice(-6).toUpperCase()}</span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">{ticket.title}</h1>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${priorityStyles[ticket.priority]}`}>
                {ticket.priority} Priority
              </span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[ticket.status]}`}>
                {ticket.status}
              </span>
              <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                {ticket.category}
              </span>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link
              href={`/tickets/${id}/edit`}
              className="px-3 py-1.5 text-sm bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 font-medium transition-colors"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="px-3 py-1.5 text-sm bg-red-50 text-red-700 rounded-lg hover:bg-red-100 font-medium transition-colors disabled:opacity-50"
            >
              {deleting ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-slate-500 border-t border-slate-100 pt-5">
          <div>
            <p className="text-xs text-slate-400 mb-1">Created by</p>
            <p className="font-medium text-slate-700">{ticket.createdBy}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Assigned to</p>
            <p className="font-medium text-slate-700">{ticket.assignedTo || '—'}</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs text-slate-400 mb-1">Created</p>
            <p className="font-medium text-slate-700">{created}</p>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-5">
          <h3 className="text-sm font-medium text-slate-700 mb-2">Description</h3>
          <p className="text-slate-600 text-sm whitespace-pre-wrap leading-relaxed">{ticket.description}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-slate-800 mb-5">Activity Timeline</h2>
        <ActivityTimeline activity={ticket.activity} />

        <form onSubmit={handleAddComment} className="mt-6 flex gap-2 border-t border-slate-100 pt-5">
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment or note…"
            className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={addingComment || !comment.trim()}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {addingComment ? 'Adding…' : 'Add'}
          </button>
        </form>
      </div>
    </div>
  );
}
