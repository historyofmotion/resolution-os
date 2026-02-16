import { useEffect, useState } from "react";
import { useStore } from "./store";
import { AddGoalModal } from "./AddGoalModal";
import { CheckInModal } from "./CheckInModal";
import { EditGoalModal } from "./EditGoalModal";
import { GoalCard } from "./GoalCard";
import type { Goal } from "./types";

export default function App() {
  const { goals, hydrate, isHydrated, reorderGoals } = useStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const handleCheckIn = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsCheckInModalOpen(true);
  };

  const handleEdit = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsEditModalOpen(true);
  };

  const handleMoveUp = async (goal: Goal, index: number) => {
    if (index === 0) return;
    const newGoals = [...goals];
    [newGoals[index], newGoals[index - 1]] = [
      newGoals[index - 1],
      newGoals[index],
    ];
    // Update manualOrder for both goals
    newGoals[index].manualOrder = Date.now() - index;
    newGoals[index - 1].manualOrder = Date.now() - (index - 1);
    await reorderGoals(newGoals);
  };

  const handleMoveDown = async (goal: Goal, index: number) => {
    if (index === goals.length - 1) return;
    const newGoals = [...goals];
    [newGoals[index], newGoals[index + 1]] = [
      newGoals[index + 1],
      newGoals[index],
    ];
    // Update manualOrder for both goals
    newGoals[index].manualOrder = Date.now() - index;
    newGoals[index + 1].manualOrder = Date.now() - (index + 1);
    await reorderGoals(newGoals);
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = async (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null) {
      setDraggedIndex(null);
      return;
    }

    if (draggedIndex === dropIndex) {
      setDraggedIndex(null);
      return;
    }

    const newGoals = [...goals];
    const draggedGoal = newGoals[draggedIndex];

    // Remove from original position
    newGoals.splice(draggedIndex, 1);

    // Adjust drop index if we removed an item before it
    const adjustedDropIndex = draggedIndex < dropIndex ? dropIndex - 1 : dropIndex;

    // Insert at new position
    newGoals.splice(adjustedDropIndex, 0, draggedGoal);

    // Update manualOrder for all goals
    for (let i = 0; i < newGoals.length; i++) {
      newGoals[i].manualOrder = Date.now() - i;
    }

    await reorderGoals(newGoals);
    setDraggedIndex(null);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Resolution OS</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          + Add Goal
        </button>
      </div>

      {!isHydrated ? (
        <div className="text-center py-8 text-gray-500">Loading…</div>
      ) : goals.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg mb-2">No goals yet.</p>
          <p className="text-sm">Click "Add Goal" to get started!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((goal, index) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              index={index}
              totalGoals={goals.length}
              onEdit={handleEdit}
              onCheckIn={handleCheckIn}
              onMoveUp={handleMoveUp}
              onMoveDown={handleMoveDown}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            />
          ))}
        </div>
      )}

      <AddGoalModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <CheckInModal
        isOpen={isCheckInModalOpen}
        goal={selectedGoal}
        onClose={() => {
          setIsCheckInModalOpen(false);
          setSelectedGoal(null);
        }}
      />

      <EditGoalModal
        isOpen={isEditModalOpen}
        goal={selectedGoal}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedGoal(null);
        }}
      />
    </div>
  );
}
