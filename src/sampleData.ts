import type { Goal, Checkin } from "./types";

function generateCheckinsForGoal(
  goalId: string,
  weeks: number = 8,
  frequency: number = 2
): Checkin[] {
  const checkins: Checkin[] = [];
  const now = new Date();
  
  for (let week = 0; week < weeks; week++) {
    const checkinsInWeek = Math.random() > 0.3 ? frequency : frequency - 1; // Occasional missed weeks
    
    for (let i = 0; i < checkinsInWeek; i++) {
      const daysAgo = (weeks - week - 1) * 7 + Math.random() * 6;
      const checkinDate = new Date(now);
      checkinDate.setDate(checkinDate.getDate() - daysAgo);

      // Create realistic progress values with trends
      const trend = week / weeks; // Progress increases over time
      const variance = (Math.random() - 0.5) * 4; // Random variance
      
      let progressValue = Math.round(3 + trend * 4 + variance);
      progressValue = Math.max(1, Math.min(10, progressValue));

      checkins.push({
        id: crypto.randomUUID(),
        createdAt: checkinDate.toISOString(),
        progressValue,
        note: `Week ${week + 1} progress update`,
        obstacles: [],
        wins: ["Stayed committed"],
        confidence: Math.round(5 + trend * 3 + (Math.random() - 0.5) * 2),
      });
    }
  }

  return checkins.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function createSampleGoals(): Goal[] {
  const now = new Date();
  const baseTime = now.getTime();

  return [
    {
      id: "goal-1",
      originalText: "Exercise regularly",
      summary: "Exercise 4x per week",
      category: "Health",
      tags: ["fitness", "morning"],
      measurementType: "numeric_increase",
      measurementConfig: {},
      currentValue: 8,
      targetValue: 16,
      manualOrder: baseTime,
      cadenceDays: 3,
      nextCheckinAt: now.toISOString(),
      status: "active",
      createdAt: new Date(now.getTime() - 8 * 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: now.toISOString(),
      checkins: generateCheckinsForGoal("goal-1", 8, 2),
    },
    {
      id: "goal-2",
      originalText: "Read more books",
      summary: "Read 2 books per month",
      category: "Learning",
      tags: ["reading", "personal-growth"],
      measurementType: "numeric_increase",
      measurementConfig: {},
      currentValue: 12,
      targetValue: 24,
      manualOrder: baseTime - 1000,
      cadenceDays: 7,
      nextCheckinAt: now.toISOString(),
      status: "active",
      createdAt: new Date(now.getTime() - 8 * 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: now.toISOString(),
      checkins: generateCheckinsForGoal("goal-2", 8, 2),
    },
    {
      id: "goal-3",
      originalText: "Meditate daily",
      summary: "10 min daily meditation",
      category: "Spiritual",
      tags: ["mindfulness", "daily"],
      measurementType: "streak",
      measurementConfig: {},
      currentValue: 35,
      targetValue: 60,
      manualOrder: baseTime - 2000,
      cadenceDays: 1,
      nextCheckinAt: now.toISOString(),
      status: "active",
      createdAt: new Date(now.getTime() - 8 * 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: now.toISOString(),
      checkins: generateCheckinsForGoal("goal-3", 8, 3),
    },
    {
      id: "goal-4",
      originalText: "Learn TypeScript",
      summary: "Complete TypeScript course",
      category: "Learning",
      tags: ["coding", "professional"],
      measurementType: "numeric_increase",
      measurementConfig: {},
      currentValue: 6,
      targetValue: 10,
      manualOrder: baseTime - 3000,
      cadenceDays: 7,
      nextCheckinAt: now.toISOString(),
      status: "active",
      createdAt: new Date(now.getTime() - 8 * 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: now.toISOString(),
      checkins: generateCheckinsForGoal("goal-4", 8, 1),
    },
  ];
}
