import { useState } from "react";
import { useStore } from "./store";
import type { Goal } from "./types";

interface CheckInModalProps {
  isOpen: boolean;
  goal: Goal | null;
  onClose: () => void;
}

export function CheckInModal({ isOpen, goal, onClose }: CheckInModalProps) {
  const { upsertGoal } = useStore();
  const [progressValue, setProgressValue] = useState("");
  const [note, setNote] = useState("");
  const [wins, setWins] = useState("");
  const [obstacles, setObstacles] = useState("");
  const [confidence, setConfidence] = useState("5");
  const [loading, setLoading] = useState(false);

  if (!goal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newCheckin = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        progressValue: progressValue ? parseInt(progressValue) : null,
        note,
        obstacles: obstacles
          .split("\n")
          .map(o => o.trim())
          .filter(o => o.length > 0),
        wins: wins
          .split("\n")
          .map(w => w.trim())
          .filter(w => w.length > 0),
        confidence: confidence ? parseInt(confidence) : null,
      };

      const progressNum = progressValue ? parseInt(progressValue) : 0;
      const updatedGoal: Goal = {
        ...goal,
        checkins: [newCheckin, ...goal.checkins],
        currentValue: Math.max(goal.currentValue, progressNum),
        updatedAt: new Date().toISOString(),
      };

      await upsertGoal(updatedGoal);
      setProgressValue("");
      setNote("");
      setWins("");
      setObstacles("");
      setConfidence("5");
      onClose();
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Check In: {goal.summary}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Progress Value
            </label>
            <input
              type="number"
              value={progressValue}
              onChange={(e) => setProgressValue(e.target.value)}
              placeholder="e.g., 4"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Current: {goal.currentValue} / Target: {goal.targetValue}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="How did it go?"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Wins (one per line)
            </label>
            <textarea
              value={wins}
              onChange={(e) => setWins(e.target.value)}
              placeholder="What went well?"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Obstacles (one per line)
            </label>
            <textarea
              value={obstacles}
              onChange={(e) => setObstacles(e.target.value)}
              placeholder="What got in the way?"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Confidence (1-10)
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={confidence}
              onChange={(e) => setConfidence(e.target.value)}
              className="w-full"
            />
            <p className="text-sm text-center text-gray-600 mt-1">
              {confidence}/10
            </p>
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
              disabled={loading}
              className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Check-in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
