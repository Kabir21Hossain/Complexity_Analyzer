/** SVG gradient defs for Recharts */
export default function ChartGradients() {
  return (
    <defs>
      <linearGradient id="gradCyan" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.9} />
        <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.1} />
      </linearGradient>
      <linearGradient id="gradPurple" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.9} />
        <stop offset="100%" stopColor="#a78bfa" stopOpacity={0.1} />
      </linearGradient>
      <linearGradient id="gradIndigo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#818cf8" />
        <stop offset="100%" stopColor="#22d3ee" />
      </linearGradient>
      <linearGradient id="gradEmerald" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#34d399" stopOpacity={0.8} />
        <stop offset="100%" stopColor="#34d399" stopOpacity={0.2} />
      </linearGradient>
    </defs>
  );
}
