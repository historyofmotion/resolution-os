import { useEffect } from "react";
import { useStore } from "./store";

export default function App() {
  const { goals, hydrate, isHydrated } = useStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-xl font-medium mb-4">Resolution OS</h1>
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
    </div>
  );
}