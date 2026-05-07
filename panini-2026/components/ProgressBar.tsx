interface Props {
  pct: number;
  size?: 'sm' | 'md';
}

export default function ProgressBar({ pct, size = 'md' }: Props) {
  const h = size === 'sm' ? 'h-1.5' : 'h-2.5';
  return (
    <div className={`w-full bg-gray-200 rounded-full ${h} overflow-hidden`}>
      <div
        className={`${h} rounded-full transition-all duration-300 ${
          pct === 100
            ? 'bg-green-500'
            : pct >= 50
            ? 'bg-yellow-400'
            : 'bg-blue-500'
        }`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
