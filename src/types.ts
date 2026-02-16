export type GoalStatus = "active" | "archived";
export type MeasurementType =
  | "numeric_increase"
  | "numeric_decrease"
  | "cumulative_effort"
  | "streak"
  | "milestone"
  | "qualitative_rating"
  | "binary";

export type GoalCategory =
  | "Health"
  | "Learning"
  | "Relationships"
  | "Finance"
  | "Creative"
  | "Spiritual"
  | "Professional"
  | "Habit"
  | "Other";

export type Checkin = {
  id: string;
  createdAt: string;
  progressValue: number | null;
  note: string;
  obstacles: string[];
  wins: string[];
  confidence: number | null;
};

export type Goal = {
  id: string;
  originalText: string;
  summary: string;
  category: GoalCategory;
  tags: string[];
  measurementType: MeasurementType;
  measurementConfig: Record<string, unknown>;
  currentValue: number;
  targetValue: number;
  manualOrder: number;
  cadenceDays: number;
  nextCheckinAt: string;
  status: GoalStatus;
  createdAt: string;
  updatedAt: string;
  checkins: Checkin[];
};