export type ClientStatus = "active" | "onboarding" | "paused";

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  status: ClientStatus;
  age: number;
  weightKg: number;
  heightCm: number;
  notes: string;
  lastVisit: string;
  nextVisit: string;
}

export interface MealItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealPlan {
  id: string;
  title: string;
  clientId: string;
  caloriesTarget: number;
  days: number;
  focus: string;
  meals: MealItem[];
  updatedAt: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  date: string;
  time: string;
  type: "Initial consult" | "Follow-up" | "Meal review" | "Check-in";
  notes: string;
  status: "scheduled" | "completed" | "cancelled";
}

export const SEED_CLIENTS: Client[] = [
  {
    id: "c1",
    name: "Amina Rahman",
    email: "amina.r@email.com",
    phone: "+1 555 0142",
    goal: "Sustainable weight management",
    status: "active",
    age: 34,
    weightKg: 72,
    heightCm: 165,
    notes: "Prefers plant-forward meals. Sensitive to dairy.",
    lastVisit: "2026-08-05",
    nextVisit: "2026-08-19",
  },
  {
    id: "c2",
    name: "Daniel Okoye",
    email: "daniel.o@email.com",
    phone: "+1 555 0198",
    goal: "Sports performance nutrition",
    status: "active",
    age: 28,
    weightKg: 81,
    heightCm: 180,
    notes: "Marathon training. Needs higher carb days on weekends.",
    lastVisit: "2026-08-08",
    nextVisit: "2026-08-15",
  },
  {
    id: "c3",
    name: "Sofia Mendes",
    email: "sofia.m@email.com",
    phone: "+1 555 0117",
    goal: "Gestational nutrition support",
    status: "onboarding",
    age: 31,
    weightKg: 68,
    heightCm: 170,
    notes: "Second trimester. Focus on iron and calcium.",
    lastVisit: "2026-08-10",
    nextVisit: "2026-08-17",
  },
  {
    id: "c4",
    name: "James Whitaker",
    email: "james.w@email.com",
    phone: "+1 555 0163",
    goal: "Type 2 diabetes meal planning",
    status: "active",
    age: 52,
    weightKg: 89,
    heightCm: 175,
    notes: "Glucose logging daily. Avoid refined sugars.",
    lastVisit: "2026-07-30",
    nextVisit: "2026-08-20",
  },
  {
    id: "c5",
    name: "Priya Nair",
    email: "priya.n@email.com",
    phone: "+1 555 0188",
    goal: "IBS-friendly meal structure",
    status: "paused",
    age: 39,
    weightKg: 61,
    heightCm: 162,
    notes: "Low-FODMAP trial paused until next consult.",
    lastVisit: "2026-07-12",
    nextVisit: "2026-08-25",
  },
];

export const SEED_MEAL_PLANS: MealPlan[] = [
  {
    id: "m1",
    title: "Plant-forward balance",
    clientId: "c1",
    caloriesTarget: 1800,
    days: 7,
    focus: "Weight management",
    updatedAt: "2026-08-09",
    meals: [
      { id: "f1", name: "Oat bowl with berries", calories: 380, protein: 14, carbs: 58, fat: 10 },
      { id: "f2", name: "Lentil salad bowl", calories: 520, protein: 28, carbs: 62, fat: 16 },
      { id: "f3", name: "Grilled tofu & greens", calories: 480, protein: 32, carbs: 28, fat: 22 },
    ],
  },
  {
    id: "m2",
    title: "Endurance fuel week",
    clientId: "c2",
    caloriesTarget: 2800,
    days: 7,
    focus: "Performance",
    updatedAt: "2026-08-08",
    meals: [
      { id: "f4", name: "Egg & rice scramble", calories: 620, protein: 34, carbs: 68, fat: 20 },
      { id: "f5", name: "Chicken quinoa plate", calories: 740, protein: 48, carbs: 72, fat: 22 },
      { id: "f6", name: "Salmon sweet potato", calories: 690, protein: 42, carbs: 55, fat: 28 },
    ],
  },
  {
    id: "m3",
    title: "Glucose-steady day",
    clientId: "c4",
    caloriesTarget: 2000,
    days: 14,
    focus: "Diabetes support",
    updatedAt: "2026-08-01",
    meals: [
      { id: "f7", name: "Greek yogurt parfait", calories: 320, protein: 24, carbs: 28, fat: 10 },
      { id: "f8", name: "Turkey veggie wrap", calories: 450, protein: 32, carbs: 38, fat: 16 },
      { id: "f9", name: "Baked fish & broccoli", calories: 510, protein: 40, carbs: 22, fat: 24 },
    ],
  },
];

export const SEED_APPOINTMENTS: Appointment[] = [
  {
    id: "a1",
    clientId: "c2",
    date: "2026-08-15",
    time: "09:30",
    type: "Follow-up",
    notes: "Review race-week carb loading.",
    status: "scheduled",
  },
  {
    id: "a2",
    clientId: "c3",
    date: "2026-08-17",
    time: "11:00",
    type: "Initial consult",
    notes: "Complete intake and lab review.",
    status: "scheduled",
  },
  {
    id: "a3",
    clientId: "c1",
    date: "2026-08-19",
    time: "14:00",
    type: "Meal review",
    notes: "Adjust evening snacks.",
    status: "scheduled",
  },
  {
    id: "a4",
    clientId: "c4",
    date: "2026-08-20",
    time: "10:15",
    type: "Check-in",
    notes: "Discuss glucose trends.",
    status: "scheduled",
  },
  {
    id: "a5",
    clientId: "c5",
    date: "2026-08-05",
    time: "16:00",
    type: "Follow-up",
    notes: "Paused plan discussion.",
    status: "completed",
  },
];

export function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function bmi(weightKg: number, heightCm: number) {
  const m = heightCm / 100;
  return +(weightKg / (m * m)).toFixed(1);
}
