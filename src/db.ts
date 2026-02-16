import Dexie, { Table } from "dexie";
import type { Goal } from "./types";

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