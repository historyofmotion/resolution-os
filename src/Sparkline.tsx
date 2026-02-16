import type { Checkin } from "./types";

interface SparklineProps {
  checkins: Checkin[];
  weeks?: number;
}

export function Sparkline({ checkins, weeks = 8 }: SparklineProps) {
  // Group check-ins by week
  const now = new Date();
  const weekData: { week: number; max: number; count: number }[] = [];

  for (let i = 0; i < weeks; i++) {
    const weekStart = new Date(now);
    weekStart.setDate(weekStart.getDate() - (weeks - 1 - i) * 7);
    weekStart.setHours(0, 0, 0, 0);

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 7);

    const weekCheckins = checkins.filter((c) => {
      const date = new Date(c.createdAt);
      return date >= weekStart && date < weekEnd;
    });

    const maxValue = weekCheckins.length > 0
      ? Math.max(...weekCheckins.map((c) => c.progressValue || 0))
      : 0;

    weekData.push({
      week: i,
      max: maxValue,
      count: weekCheckins.length,
    });
  }

  const maxValue = Math.max(...weekData.map((w) => w.max), 1);
  const barWidth = 100 / weeks;

  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-medium text-gray-700">8-week trend</p>
      <div className="flex gap-0.5 items-end h-12 bg-gray-50 p-1 rounded">
        {weekData.map((data) => {
          const heightPercent = (data.max / maxValue) * 100;
          const hasData = data.count > 0;

          return (
            <div
              key={data.week}
              className="flex-1 rounded-sm transition-all"
              style={{
                height: `${Math.max(heightPercent, 8)}%`,
                backgroundColor: hasData ? "#10b981" : "#f3f4f6",
              }}
              title={`Week ${data.week + 1}: ${data.count} check-in${data.count !== 1 ? "s" : ""}, max: ${data.max}`}
            />
          );
        })}
      </div>
    </div>
  );
}
