import Dexie, { Table } from "dexie";
import type { Goal } from "./types";
import { createSampleGoals } from "./sampleData";

class ResolutionOSDB extends Dexie {
  goals!: Table<Goal, string>;
  constructor() {
    super("resolution-os");
    this.version(1).stores({
      goals: "id, status, manualOrder, updatedAt"
    });
  }
}

export const db = new ResolutionOSDB();

// Initialize with sample data if empty
export async function initializeDatabase() {
  const count = await db.goals.count();
  if (count === 0) {
    const sampleGoals = createSampleGoals();
    await db.goals.bulkAdd(sampleGoals);
  }
}
