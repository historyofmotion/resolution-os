import React from "react";
import { useStore } from "./store";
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
  const progressPercent = Math.min(
    (goal.currentValue / goal.targetValue) * 100,
    100
  );
  const lastCheckin = goal.checkins[0];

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
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{goal.summary}</h3>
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
      </div>

      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-600">
            {goal.currentValue} / {goal.targetValue}
          </span>
          <span className="text-xs text-gray-500">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {lastCheckin && (
        <div className="mb-3 p-2 bg-gray-50 rounded text-sm">
          <p className="text-gray-700">
            {lastCheckin.note || "Recent check-in"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(lastCheckin.createdAt).toLocaleDateString()}
          </p>
        </div>
      )}

      <div className="flex gap-2 mb-3">
        <button
          onClick={() => onCheckIn(goal)}
          className="flex-1 px-4 py-2 text-sm font-medium bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          ✓ Check In
        </button>
        <button
          onClick={() => onEdit(goal)}
          className="px-3 py-2 text-lg bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
          title="Edit"
        >
          ✏️
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-2 text-lg bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
          title="Delete"
        >
          🗑️
        </button>
      </div>

      <div className="flex gap-1">
        <button
          onClick={() => onMoveUp(goal, index)}
          disabled={index === 0}
          className="px-2 py-1 text-xs border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ↑
        </button>
        <button
          onClick={() => onMoveDown(goal, index)}
          disabled={index === totalGoals - 1}
          className="px-2 py-1 text-xs border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ↓
        </button>
      </div>
    </div>
  );
}
