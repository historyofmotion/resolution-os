import type { Goal } from "./types";
import { PieChart } from "./PieChart";

interface OverallProgressProps {
  goals: Goal[];
}

export function OverallProgress({ goals }: OverallProgressProps) {
  const totalCurrent = goals.reduce((sum, g) => sum + g.currentValue, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetValue, 0);
  const activeGoals = goals.filter((g) => g.status === "active").length;
  const completedGoals = goals.filter((g) => g.currentValue >= g.targetValue).length;

  const totalCheckins = goals.reduce((sum, g) => sum + g.checkins.length, 0);
  const lastWeekCheckins = goals.reduce((sum, g) => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const recentCheckins = g.checkins.filter(
      (c) => new Date(c.createdAt) >= oneWeekAgo
    );
    return sum + recentCheckins.length;
  }, 0);

  return (
    <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
      <h2 className="text-sm font-semibold text-gray-900 mb-4">Overall Progress</h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-xs text-gray-600">Active Goals</p>
            <p className="text-2xl font-bold text-gray-900">{activeGoals}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div>
            <p className="text-xs text-gray-600">Completed</p>
            <p className="text-2xl font-bold text-green-600">{completedGoals}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div>
            <p className="text-xs text-gray-600">This Week</p>
            <p className="text-2xl font-bold text-blue-600">{lastWeekCheckins}</p>
            <p className="text-xs text-gray-500">check-ins</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div>
            <p className="text-xs text-gray-600">Total Progress</p>
            <p className="text-2xl font-bold text-gray-900">
              {totalTarget > 0 ? Math.round((totalCurrent / totalTarget) * 100) : 0}%
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all"
          style={{
            width: `${totalTarget > 0 ? (totalCurrent / totalTarget) * 100 : 0}%`,
          }}
        />
      </div>
    </div>
  );
}
