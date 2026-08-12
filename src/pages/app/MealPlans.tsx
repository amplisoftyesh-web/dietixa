import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { uid } from "../../data/store";
import type { MealItem, MealPlan } from "../../data/store";
import { usePracticeContext } from "./PracticeContext";

export function MealPlans() {
  const { clients, mealPlans, addMealPlan, deleteMealPlan } = usePracticeContext();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [clientId, setClientId] = useState(clients[0]?.id ?? "");
  const [caloriesTarget, setCaloriesTarget] = useState(2000);
  const [days, setDays] = useState(7);
  const [focus, setFocus] = useState("General wellness");
  const [mealName, setMealName] = useState("");
  const [mealCals, setMealCals] = useState(400);
  const [mealProtein, setMealProtein] = useState(20);
  const [mealCarbs, setMealCarbs] = useState(40);
  const [mealFat, setMealFat] = useState(12);
  const [meals, setMeals] = useState<MealItem[]>([]);

  const clientName = useMemo(() => {
    const map = Object.fromEntries(clients.map((c) => [c.id, c.name]));
    return (id: string) => map[id] ?? "Unassigned";
  }, [clients]);

  function addMeal() {
    if (!mealName.trim()) return;
    setMeals((m) => [
      ...m,
      {
        id: uid("f"),
        name: mealName.trim(),
        calories: mealCals,
        protein: mealProtein,
        carbs: mealCarbs,
        fat: mealFat,
      },
    ]);
    setMealName("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!clientId) return;
    const plan: MealPlan = {
      id: uid("m"),
      title,
      clientId,
      caloriesTarget,
      days,
      focus,
      meals,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    addMealPlan(plan);
    setTitle("");
    setFocus("General wellness");
    setMeals([]);
    setOpen(false);
  }

  return (
    <div>
      <header className="app-header">
        <div>
          <h1>Meal plans</h1>
          <p>Design calorie-aware plans tied to each client.</p>
        </div>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => {
            setClientId(clients[0]?.id ?? "");
            setOpen(true);
          }}
          disabled={clients.length === 0}
        >
          New meal plan
        </button>
      </header>

      <div className="dash-grid">
        {mealPlans.map((plan) => {
          const total = plan.meals.reduce((sum, m) => sum + m.calories, 0);
          return (
            <article className="panel" key={plan.id}>
              <div className="list-row" style={{ borderBottom: "0", paddingTop: 0 }}>
                <div>
                  <h2 style={{ marginBottom: "0.25rem" }}>{plan.title}</h2>
                  <span>
                    {clientName(plan.clientId)} · updated {plan.updatedAt}
                  </span>
                </div>
                <button
                  type="button"
                  className="danger"
                  style={{
                    border: "1px solid var(--line)",
                    background: "white",
                    borderRadius: 999,
                    padding: "0.35rem 0.75rem",
                    fontWeight: 600,
                    color: "#9b2c2c",
                  }}
                  onClick={() => deleteMealPlan(plan.id)}
                >
                  Delete
                </button>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                <span className="badge badge-success">{plan.caloriesTarget} kcal target</span>
                <span className="badge badge-info">{plan.days} days</span>
                <span className="badge">{plan.focus}</span>
              </div>
              {plan.meals.map((meal) => (
                <div className="meal-item" key={meal.id}>
                  <div>
                    <strong>{meal.name}</strong>
                    <div className="meal-macros">
                      P {meal.protein}g · C {meal.carbs}g · F {meal.fat}g
                    </div>
                  </div>
                  <span>{meal.calories} kcal</span>
                </div>
              ))}
              <div className="list-row" style={{ borderBottom: 0 }}>
                <strong>Listed meal energy</strong>
                <span>{total} kcal</span>
              </div>
            </article>
          );
        })}
      </div>

      {mealPlans.length === 0 && <p className="empty">No meal plans yet. Create your first one.</p>}

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={onSubmit}>
            <h2>Create meal plan</h2>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="title">Plan title</label>
                <input
                  id="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="client">Client</label>
                <select
                  id="client"
                  required
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                >
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="focus">Focus</label>
                <input id="focus" value={focus} onChange={(e) => setFocus(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="cals">Calorie target</label>
                <input
                  id="cals"
                  type="number"
                  min={800}
                  value={caloriesTarget}
                  onChange={(e) => setCaloriesTarget(Number(e.target.value))}
                />
              </div>
              <div className="field">
                <label htmlFor="days">Days</label>
                <input
                  id="days"
                  type="number"
                  min={1}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="panel" style={{ padding: "0.9rem", boxShadow: "none" }}>
              <h2>Add meals</h2>
              <div className="form-grid">
                <div className="field full">
                  <label htmlFor="meal">Meal name</label>
                  <input
                    id="meal"
                    value={mealName}
                    onChange={(e) => setMealName(e.target.value)}
                    placeholder="e.g. Chickpea grain bowl"
                  />
                </div>
                <div className="field">
                  <label htmlFor="mc">Calories</label>
                  <input
                    id="mc"
                    type="number"
                    value={mealCals}
                    onChange={(e) => setMealCals(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="mp">Protein</label>
                  <input
                    id="mp"
                    type="number"
                    value={mealProtein}
                    onChange={(e) => setMealProtein(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="mcarb">Carbs</label>
                  <input
                    id="mcarb"
                    type="number"
                    value={mealCarbs}
                    onChange={(e) => setMealCarbs(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="mf">Fat</label>
                  <input
                    id="mf"
                    type="number"
                    value={mealFat}
                    onChange={(e) => setMealFat(Number(e.target.value))}
                  />
                </div>
              </div>
              <button type="button" className="btn btn-ghost" onClick={addMeal} style={{ marginTop: "0.75rem" }}>
                Add meal to plan
              </button>
              {meals.map((m) => (
                <div className="meal-item" key={m.id}>
                  <strong>{m.name}</strong>
                  <span>{m.calories} kcal</span>
                </div>
              ))}
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save plan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
