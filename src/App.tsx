import { useEffect, useState } from "react";
import { useStore } from "./store";
import { AddGoalModal } from "./AddGoalModal";

export default function App() {
  const { goals, hydrate, isHydrated } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-medium">Resolution OS</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Add Goal
        </button>
      </div>

      {!isHydrated ? (
        <div>Loading…</div>
      ) : goals.length === 0 ? (
        <div>No goals yet.</div>
      ) : (
        goals.map(g => (
          <div key={g.id} className="mb-2 p-3 bg-white rounded-xl border">
            {g.summary}
          </div>
        ))
      )}

      <AddGoalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
