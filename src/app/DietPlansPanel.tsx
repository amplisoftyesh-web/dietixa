"use client";

import { useEffect, useState } from "react";
import type { DietPlan } from "@/lib/types";

type FormState = {
  patientName: string;
  title: string;
  calories: string;
  notes: string;
};

const emptyForm: FormState = {
  patientName: "",
  title: "",
  calories: "",
  notes: "",
};

export default function DietPlansPanel() {
  const [plans, setPlans] = useState<DietPlan[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function loadPlans() {
    const response = await fetch("/api/diet-plans");
    const data = await response.json();
    setPlans(data.plans ?? []);
  }

  useEffect(() => {
    loadPlans();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/diet-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: form.patientName,
          title: form.title,
          calories: Number(form.calories),
          notes: form.notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Could not save the diet plan.");
        return;
      }

      setForm(emptyForm);
      setPlans((current) => [data.plan, ...current]);
    } catch {
      setError("Network error while saving the diet plan.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-accent">New diet plan</h2>
        <p className="mt-1 text-sm text-foreground/70">
          Create a plan for a patient — the core workflow dietitians use in Dietixa.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium">
            Patient name
            <input
              className="mt-1 w-full rounded-lg border border-border px-3 py-2"
              value={form.patientName}
              onChange={(event) =>
                setForm((current) => ({ ...current, patientName: event.target.value }))
              }
              placeholder="Jane Doe"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            Plan title
            <input
              className="mt-1 w-full rounded-lg border border-border px-3 py-2"
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({ ...current, title: event.target.value }))
              }
              placeholder="Balanced maintenance"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            Daily calories
            <input
              className="mt-1 w-full rounded-lg border border-border px-3 py-2"
              type="number"
              min={1}
              value={form.calories}
              onChange={(event) =>
                setForm((current) => ({ ...current, calories: event.target.value }))
              }
              placeholder="1800"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            Notes
            <textarea
              className="mt-1 w-full rounded-lg border border-border px-3 py-2"
              rows={3}
              value={form.notes}
              onChange={(event) =>
                setForm((current) => ({ ...current, notes: event.target.value }))
              }
              placeholder="Whole grains, lean protein, hydration reminders"
            />
          </label>

          {error ? <p className="text-sm text-red-700">{error}</p> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : "Save diet plan"}
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-accent">Patient diet plans</h2>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
            {plans.length} saved
          </span>
        </div>

        {plans.length === 0 ? (
          <p className="mt-6 text-sm text-foreground/70">
            No plans yet. Create one to see patient diet plans appear here.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {plans.map((plan) => (
              <li
                key={plan.id}
                className="rounded-xl border border-border bg-background p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{plan.title}</p>
                    <p className="text-sm text-foreground/70">{plan.patientName}</p>
                  </div>
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                    {plan.calories} kcal/day
                  </span>
                </div>
                {plan.notes ? (
                  <p className="mt-3 text-sm text-foreground/80">{plan.notes}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
