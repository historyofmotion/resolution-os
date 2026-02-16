interface PieChartProps {
  current: number;
  target: number;
  size?: number;
}

export function PieChart({ current, target, size = 80 }: PieChartProps) {
  const percent = Math.min((current / target) * 100, 100);
  const circumference = 2 * Math.PI * 30; // radius = 30
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 80 80">
        {/* Background circle */}
        <circle cx="40" cy="40" r="30" fill="none" stroke="#e5e7eb" strokeWidth="6" />
        {/* Progress circle */}
        <circle
          cx="40"
          cy="40"
          r="30"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform="rotate(-90 40 40)"
          style={{ transition: "stroke-dashoffset 0.3s ease" }}
        />
        {/* Center text */}
        <text x="40" y="45" textAnchor="middle" className="text-sm font-bold fill-gray-900">
          {Math.round(percent)}%
        </text>
      </svg>
      <p className="text-xs text-gray-500 mt-1">
        {current} / {target}
      </p>
    </div>
  );
}
