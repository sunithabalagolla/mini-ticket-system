'use client';

import { useState } from 'react';
import type { TicketFormData, Priority, Status } from '@/types';

const PRIORITIES: Priority[] = ['Low', 'Medium', 'High'];
const STATUSES: Status[] = ['Open', 'In Progress', 'Closed'];
const CATEGORIES = ['Bug', 'Feature', 'Support', 'Infrastructure', 'Security', 'Performance', 'Other'];

interface TicketFormProps {
  initial?: Partial<TicketFormData>;
  onSubmit: (data: TicketFormData) => Promise<void>;
  submitLabel?: string;
}

export default function TicketForm({ initial, onSubmit, submitLabel = 'Submit' }: TicketFormProps) {
  const [form, setForm] = useState<TicketFormData>({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    priority: initial?.priority ?? 'Medium',
    category: initial?.category ?? '',
    assignedTo: initial?.assignedTo ?? '',
    status: initial?.status ?? 'Open',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function set<K extends keyof TicketFormData>(key: K, value: TicketFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm';
  const labelClass = 'block text-sm font-medium text-slate-700 mb-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div>
        <label className={labelClass}>Title *</label>
        <input
          type="text"
          required
          maxLength={200}
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          className={inputClass}
          placeholder="Brief summary of the issue"
        />
      </div>

      <div>
        <label className={labelClass}>Description *</label>
        <textarea
          required
          rows={4}
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          className={inputClass}
          placeholder="Detailed description of the issue"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Priority *</label>
          <select
            value={form.priority}
            onChange={(e) => set('priority', e.target.value as Priority)}
            className={inputClass}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Status</label>
          <select
            value={form.status}
            onChange={(e) => set('status', e.target.value as Status)}
            className={inputClass}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Category *</label>
          <select
            value={form.category}
            onChange={(e) => set('category', e.target.value)}
            className={inputClass}
            required
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Assigned To</label>
          <input
            type="text"
            value={form.assignedTo}
            onChange={(e) => set('assignedTo', e.target.value)}
            className={inputClass}
            placeholder="Name or email (optional)"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
      >
        {loading ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}
