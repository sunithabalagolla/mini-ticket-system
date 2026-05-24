'use client';

import { useEffect, useState, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import TicketForm from '@/components/TicketForm';
import ErrorState from '@/components/ErrorState';
import type { Ticket, TicketFormData } from '@/types';

export default function EditTicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  async function handleSubmit(data: TicketFormData) {
    const res = await fetch(`/api/tickets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to update ticket');
    router.push(`/tickets/${id}`);
    router.refresh();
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

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href={`/tickets/${id}`} className="text-sm text-slate-500 hover:text-slate-700">
          ← Back to ticket
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 mt-2">Edit Ticket</h1>
        <p className="text-slate-500 text-sm mt-1 font-mono">#{ticket._id.slice(-6).toUpperCase()}</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <TicketForm
          initial={{
            title: ticket.title,
            description: ticket.description,
            priority: ticket.priority,
            category: ticket.category,
            assignedTo: ticket.assignedTo,
            status: ticket.status,
          }}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
