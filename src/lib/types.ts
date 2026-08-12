export type DietPlan = {
  id: string;
  patientName: string;
  title: string;
  calories: number;
  notes: string;
  createdAt: string;
};

export type CreateDietPlanInput = {
  patientName: string;
  title: string;
  calories: number;
  notes?: string;
};
