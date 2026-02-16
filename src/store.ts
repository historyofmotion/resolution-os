import { create } from "zustand";
import { db } from "./db";
import type { Goal } from "./types";

type State = {
  goals: Goal[];
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  upsertGoal: (goal: Goal) => Promise<void>;
};

export const useStore = create<State>((set, get) => ({
  goals: [],
  isHydrated: false,
  hydrate: async () => {
    const goals = await db.goals.toArray();
    set({ goals, isHydrated: true });
  },
  upsertGoal: async (goal) => {
    await db.goals.put(goal);
    set({ goals: [...get().goals.filter(g => g.id !== goal.id), goal] });
  }
}));