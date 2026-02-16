import { useState } from "react";
import { useStore } from "./store";
import type { Goal, GoalCategory, MeasurementType } from "./types";

interface AddGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES: GoalCategory[] = [
  "Health",
  "Learning",
  "Relationships",
  "Finance",
  "Creative",
  "Spiritual",
  "Professional",
  "Habit",
  "Other",
];

const MEASUREMENT_TYPES: MeasurementType[] = [
  "numeric_increase",
  "numeric_decrease",
  "cumulative_effort",
  "streak",
  "milestone",
  "qualitative_rating",
  "binary",
];

export function AddGoalModal({ isOpen, onClose }: AddGoalModalProps) {
  const { upsertGoal } = useStore();
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState<GoalCategory>("Health");
  const [measurementType, setMeasurementType] =
    useState<MeasurementType>("numeric_increase");
  const [targetValue, setTargetValue] = useState("10");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;

    setLoading(true);
    try {
      const newGoal: Goal = {
        id: crypto.randomUUID(),
        originalText: summary,
        summary: summary,
        category,
        tags: [],
        measurementType,
        measurementConfig: {},
        currentValue: 0,
        targetValue: parseInt(targetValue) || 10,
        manualOrder: Date.now(),
        cadenceDays: 7,
        nextCheckinAt: new Date().toISOString(),
        status: "active",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        checkins: [],
      };

      await upsertGoal(newGoal);
      setSummary("");
      setCategory("Health");
      setMeasurementType("numeric_increase");
      setTargetValue("10");
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
        <h2 className="text-lg font-semibold mb-4">Add Goal</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Goal</label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g., Exercise 4x per week"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GoalCategory)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Measurement Type
            </label>
            <select
              value={measurementType}
              onChange={(e) =>
                setMeasurementType(e.target.value as MeasurementType)
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {MEASUREMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Target Value
            </label>
            <input
              type="number"
              value={targetValue}
              onChange={(e) => setTargetValue(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !summary.trim()}
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? "Adding..." : "Add Goal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
