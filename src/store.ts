import { create } from "zustand";
import { db, initializeDatabase } from "./db";
import type { Goal } from "./types";

type State = {
  goals: Goal[];
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  upsertGoal: (goal: Goal) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  reorderGoals: (goals: Goal[]) => Promise<void>;
};

export const useStore = create<State>((set, get) => ({
  goals: [],
  isHydrated: false,
  hydrate: async () => {
    await initializeDatabase();
    const goals = await db.goals.toArray();
    set({ goals, isHydrated: true });
  },
  upsertGoal: async (goal) => {
    await db.goals.put(goal);
    set({ goals: [...get().goals.filter(g => g.id !== goal.id), goal] });
  },
  deleteGoal: async (id) => {
    await db.goals.delete(id);
    set({ goals: get().goals.filter(g => g.id !== id) });
  },
  reorderGoals: async (goals) => {
    for (const goal of goals) {
      await db.goals.put(goal);
    }
    set({ goals });
  }
}));
