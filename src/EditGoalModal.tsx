import { useState, useEffect } from "react";
import { useStore } from "./store";
import type { Goal, GoalCategory, MeasurementType } from "./types";

interface EditGoalModalProps {
  isOpen: boolean;
  goal: Goal | null;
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

export function EditGoalModal({ isOpen, goal, onClose }: EditGoalModalProps) {
  const { upsertGoal } = useStore();
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState<GoalCategory>("Health");
  const [measurementType, setMeasurementType] =
    useState<MeasurementType>("numeric_increase");
  const [targetValue, setTargetValue] = useState("10");
  const [cadenceDays, setCadenceDays] = useState("7");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (goal && isOpen) {
      setSummary(goal.summary);
      setCategory(goal.category);
      setMeasurementType(goal.measurementType);
      setTargetValue(goal.targetValue.toString());
      setCadenceDays(goal.cadenceDays.toString());
      setTags(goal.tags.join(", "));
    }
  }, [goal, isOpen]);

  if (!goal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;

    setLoading(true);
    try {
      const updatedGoal: Goal = {
        ...goal,
        summary,
        category,
        measurementType,
        targetValue: parseInt(targetValue) || 10,
        cadenceDays: parseInt(cadenceDays) || 7,
        tags: tags
          .split(",")
          .map(t => t.trim())
          .filter(t => t.length > 0),
        updatedAt: new Date().toISOString(),
      };

      await upsertGoal(updatedGoal);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Edit Goal</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Goal</label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g., Exercise 4x per week"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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

          <div>
            <label className="block text-sm font-medium mb-1">
              Check-in Cadence (days)
            </label>
            <input
              type="number"
              value={cadenceDays}
              onChange={(e) => setCadenceDays(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g., health, morning, routine"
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
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
