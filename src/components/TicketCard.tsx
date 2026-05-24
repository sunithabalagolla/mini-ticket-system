import Link from 'next/link';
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

interface TicketCardProps {
  ticket: Ticket;
  onDelete?: (id: string) => void;
}

export default function TicketCard({ ticket, onDelete }: TicketCardProps) {
  const created = new Date(ticket.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <Link
            href={`/tickets/${ticket._id}`}
            className="font-semibold text-slate-900 hover:text-indigo-600 transition-colors line-clamp-1"
          >
            {ticket.title}
          </Link>
          <p className="text-slate-500 text-sm mt-1 line-clamp-2">{ticket.description}</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${priorityStyles[ticket.priority]}`}>
            {ticket.priority}
          </span>
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusStyles[ticket.status]}`}>
            {ticket.status}
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
        <span>#{ticket._id.slice(-6).toUpperCase()}</span>
        <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{ticket.category}</span>
        {ticket.assignedTo && <span>Assigned: {ticket.assignedTo}</span>}
        <span className="ml-auto">{created}</span>
      </div>

      <div className="mt-3 flex gap-2">
        <Link
          href={`/tickets/${ticket._id}`}
          className="text-xs text-indigo-600 hover:underline font-medium"
        >
          View
        </Link>
        <Link
          href={`/tickets/${ticket._id}/edit`}
          className="text-xs text-slate-500 hover:underline font-medium"
        >
          Edit
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(ticket._id)}
            className="text-xs text-red-500 hover:underline font-medium ml-auto"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
