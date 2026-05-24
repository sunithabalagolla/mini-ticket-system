import type { ActivityEntry } from '@/types';

interface ActivityTimelineProps {
  activity: ActivityEntry[];
}

export default function ActivityTimeline({ activity }: ActivityTimelineProps) {
  if (activity.length === 0) {
    return <p className="text-slate-400 text-sm">No activity recorded yet.</p>;
  }

  const sorted = [...activity].reverse();

  return (
    <ol className="relative border-l border-slate-200 ml-3 space-y-6">
      {sorted.map((entry, i) => {
        const date = new Date(entry.timestamp);
        const formatted = date.toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });

        return (
          <li key={i} className="ml-6">
            <span className="absolute -left-1.5 mt-1 h-3 w-3 rounded-full border-2 border-white bg-indigo-400" />
            <p className="text-sm font-medium text-slate-800">{entry.action}</p>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400">
              <span>{entry.user}</span>
              <span>·</span>
              <time>{formatted}</time>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
