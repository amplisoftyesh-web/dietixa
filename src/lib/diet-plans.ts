import type { CreateDietPlanInput, DietPlan } from "./types";

const plans: DietPlan[] = [];

export function listDietPlans(): DietPlan[] {
  return [...plans].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function createDietPlan(input: CreateDietPlanInput): DietPlan {
  const patientName = input.patientName.trim();
  const title = input.title.trim();

  if (!patientName || !title) {
    throw new Error("Patient name and plan title are required.");
  }

  if (!Number.isFinite(input.calories) || input.calories <= 0) {
    throw new Error("Calories must be a positive number.");
  }

  const plan: DietPlan = {
    id: crypto.randomUUID(),
    patientName,
    title,
    calories: Math.round(input.calories),
    notes: input.notes?.trim() ?? "",
    createdAt: new Date().toISOString(),
  };

  plans.push(plan);
  return plan;
}

export function resetDietPlansForTests(): void {
  plans.length = 0;
}
