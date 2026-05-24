'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import TicketForm from '@/components/TicketForm';
import type { TicketFormData } from '@/types';

export default function NewTicketPage() {
  const router = useRouter();

  async function handleSubmit(data: TicketFormData) {
    const res = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to create ticket');
    router.push(`/tickets/${json.ticket._id}`);
    router.refresh();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/tickets" className="text-sm text-slate-500 hover:text-slate-700">
          ← Back to tickets
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 mt-2">New Ticket</h1>
        <p className="text-slate-500 text-sm mt-1">Fill in the details to create a new support ticket</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <TicketForm onSubmit={handleSubmit} submitLabel="Create Ticket" />
      </div>
    </div>
  );
}
