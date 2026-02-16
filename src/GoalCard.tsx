import React, { useState } from "react";
import { useStore } from "./store";
import { PieChart } from "./PieChart";
import { Sparkline } from "./Sparkline";
import type { Goal } from "./types";

interface GoalCardProps {
  goal: Goal;
  index: number;
  totalGoals: number;
  onEdit: (goal: Goal) => void;
  onCheckIn: (goal: Goal) => void;
  onMoveUp: (goal: Goal, index: number) => void;
  onMoveDown: (goal: Goal, index: number) => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
}

export function GoalCard({
  goal,
  index,
  totalGoals,
  onEdit,
  onCheckIn,
  onMoveUp,
  onMoveDown,
  onDragStart,
  onDragOver,
  onDrop,
}: GoalCardProps) {
  const { deleteGoal } = useStore();
  const [showLog, setShowLog] = useState(false);

  const progressPercent = Math.min((goal.currentValue / goal.targetValue) * 100, 100);
  const isCompleted = goal.currentValue >= goal.targetValue;

  // Calculate trend
  const lastTwoWeeks = goal.checkins.filter((c) => {
    const date = new Date(c.createdAt);
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    return date >= twoWeeksAgo;
  });

  const previousTwoWeeks = goal.checkins.filter((c) => {
    const date = new Date(c.createdAt);
    const fourWeeksAgo = new Date();
    fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    return date >= fourWeeksAgo && date < twoWeeksAgo;
  });

  const recentAvg = lastTwoWeeks.length > 0
    ? lastTwoWeeks.reduce((sum, c) => sum + (c.progressValue || 0), 0) / lastTwoWeeks.length
    : 0;

  const previousAvg = previousTwoWeeks.length > 0
    ? previousTwoWeeks.reduce((sum, c) => sum + (c.progressValue || 0), 0) / previousTwoWeeks.length
    : 0;

  const trend = previousAvg > 0 ? recentAvg - previousAvg : 0;
  const trendPercent = previousAvg > 0 ? (trend / previousAvg) * 100 : 0;

  const handleDelete = async () => {
    if (confirm("Delete this goal?")) {
      await deleteGoal(goal.id);
    }
  };

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        onDragStart(e, index);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onDragOver(e);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onDrop(e, index);
      }}
      className="mb-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-gray-300 cursor-move transition-colors"
    >
      {/* Header with title and control buttons */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className={`font-semibold text-gray-900 ${isCompleted ? "line-through text-gray-400" : ""}`}>
            {goal.summary}
          </h3>
          <div className="flex gap-2 items-center mt-1">
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
              {goal.category}
            </span>
            {goal.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Control buttons in upper right */}
        <div className="flex gap-1 ml-3">
          <button
            onClick={() => onMoveUp(goal, index)}
            disabled={index === 0}
            className="p-1.5 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Move up"
          >
            ↑
          </button>
          <button
            onClick={() => onMoveDown(goal, index)}
            disabled={index === totalGoals - 1}
            className="p-1.5 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Move down"
          >
            ↓
          </button>
          <button
            onClick={() => onEdit(goal)}
            className="p-1.5 text-sm border border-blue-200 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
            title="Edit"
          >
            ✎
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 text-sm border border-red-200 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
            title="Delete"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Main content area with pie chart and sparkline */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Pie chart */}
        <div className="flex justify-center">
          <PieChart current={goal.currentValue} target={goal.targetValue} />
        </div>

        {/* Sparkline */}
        <div className="col-span-2">
          <Sparkline checkins={goal.checkins} weeks={8} />
        </div>
      </div>

      {/* Trend indicator */}
      {lastTwoWeeks.length > 0 && (
        <div className="mb-3 p-2 rounded bg-gray-50 text-sm flex items-center justify-between">
          <span className="text-gray-600">Recent trend:</span>
          <span
            className={`font-semibold ${
              trend > 0
                ? "text-green-600"
                : trend < 0
                ? "text-red-600"
                : "text-gray-600"
            }`}
          >
            {trend > 0 ? "↑" : trend < 0 ? "↓" : "→"} {Math.abs(trendPercent).toFixed(0)}%
          </span>
        </div>
      )}

      {/* Recent check-in note */}
      {goal.checkins.length > 0 && (
        <div className="mb-3 p-2 bg-blue-50 rounded text-sm">
          <p className="text-gray-700 font-medium mb-1">Last check-in</p>
          <p className="text-gray-600 text-sm">
            {goal.checkins[0].note || "No note"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(goal.checkins[0].createdAt).toLocaleDateString()}
          </p>
        </div>
      )}

      {/* Progress log */}
      {showLog && goal.checkins.length > 0 && (
        <div className="mb-3 p-3 bg-gray-50 rounded-lg max-h-40 overflow-y-auto border border-gray-200">
          <h4 className="font-medium text-xs text-gray-900 mb-2">Progress Log</h4>
          <div className="space-y-2">
            {goal.checkins.slice(0, 10).map((checkin) => (
              <div key={checkin.id} className="flex justify-between text-xs">
                <span className="text-gray-600">
                  {new Date(checkin.createdAt).toLocaleDateString()}
                </span>
                <span className="font-medium text-gray-900">
                  {checkin.progressValue ? `+${checkin.progressValue}` : "—"}
                </span>
                {checkin.confidence && (
                  <span className={`text-xs ${
                    checkin.confidence >= 7 ? "text-green-600" : checkin.confidence >= 5 ? "text-gray-600" : "text-orange-600"
                  }`}>
                    Confidence: {checkin.confidence}/10
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => onCheckIn(goal)}
          className="flex-1 px-4 py-2 text-sm font-medium bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          ✓ Check In
        </button>
        <button
          onClick={() => setShowLog(!showLog)}
          className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          {showLog ? "Hide" : "Show"} Log
        </button>
      </div>
    </div>
  );
}
