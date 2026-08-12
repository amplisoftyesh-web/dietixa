import { describe, expect, it, beforeEach } from "vitest";
import {
  createDietPlan,
  listDietPlans,
  resetDietPlansForTests,
} from "./diet-plans";

describe("diet-plans", () => {
  beforeEach(() => {
    resetDietPlansForTests();
  });

  it("creates a diet plan for a patient", () => {
    const plan = createDietPlan({
      patientName: "Jane Doe",
      title: "Balanced maintenance",
      calories: 1800,
      notes: "Focus on whole grains and lean protein.",
    });

    expect(plan.patientName).toBe("Jane Doe");
    expect(plan.title).toBe("Balanced maintenance");
    expect(plan.calories).toBe(1800);
    expect(listDietPlans()).toHaveLength(1);
  });

  it("rejects invalid calorie targets", () => {
    expect(() =>
      createDietPlan({
        patientName: "Jane Doe",
        title: "Plan",
        calories: 0,
      }),
    ).toThrow("Calories must be a positive number.");
  });
});
