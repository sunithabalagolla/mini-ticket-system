interface StatsCardProps {
  label: string;
  value: number;
  color: 'indigo' | 'blue' | 'amber' | 'green';
  icon: string;
}

const colorMap = {
  indigo: 'bg-indigo-50 border-indigo-100 text-indigo-700',
  blue: 'bg-blue-50 border-blue-100 text-blue-700',
  amber: 'bg-amber-50 border-amber-100 text-amber-700',
  green: 'bg-green-50 border-green-100 text-green-700',
};

const valueColorMap = {
  indigo: 'text-indigo-900',
  blue: 'text-blue-900',
  amber: 'text-amber-900',
  green: 'text-green-900',
};

export default function StatsCard({ label, value, color, icon }: StatsCardProps) {
  return (
    <div className={`rounded-xl border p-5 flex items-center gap-4 ${colorMap[color]}`}>
      <div className="text-3xl">{icon}</div>
      <div>
        <p className="text-sm font-medium opacity-75">{label}</p>
        <p className={`text-3xl font-bold mt-0.5 ${valueColorMap[color]}`}>{value}</p>
      </div>
    </div>
  );
}
