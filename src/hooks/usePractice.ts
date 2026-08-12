import { useCallback, useEffect, useState } from "react";
import {
  SEED_APPOINTMENTS,
  SEED_CLIENTS,
  SEED_MEAL_PLANS,
} from "../data/store";
import type { Appointment, Client, MealPlan } from "../data/store";

const KEY = "dietixa_practice_v1";

interface PracticeState {
  clients: Client[];
  mealPlans: MealPlan[];
  appointments: Appointment[];
}

function load(): PracticeState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as PracticeState;
  } catch {
    /* ignore */
  }
  return {
    clients: SEED_CLIENTS,
    mealPlans: SEED_MEAL_PLANS,
    appointments: SEED_APPOINTMENTS,
  };
}

export function usePractice() {
  const [state, setState] = useState<PracticeState>(() => load());

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const addClient = useCallback((client: Client) => {
    setState((s) => ({ ...s, clients: [client, ...s.clients] }));
  }, []);

  const updateClient = useCallback((id: string, patch: Partial<Client>) => {
    setState((s) => ({
      ...s,
      clients: s.clients.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  }, []);

  const deleteClient = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      clients: s.clients.filter((c) => c.id !== id),
      mealPlans: s.mealPlans.filter((m) => m.clientId !== id),
      appointments: s.appointments.filter((a) => a.clientId !== id),
    }));
  }, []);

  const addMealPlan = useCallback((plan: MealPlan) => {
    setState((s) => ({ ...s, mealPlans: [plan, ...s.mealPlans] }));
  }, []);

  const deleteMealPlan = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      mealPlans: s.mealPlans.filter((m) => m.id !== id),
    }));
  }, []);

  const addAppointment = useCallback((appt: Appointment) => {
    setState((s) => ({ ...s, appointments: [appt, ...s.appointments] }));
  }, []);

  const updateAppointment = useCallback(
    (id: string, patch: Partial<Appointment>) => {
      setState((s) => ({
        ...s,
        appointments: s.appointments.map((a) =>
          a.id === id ? { ...a, ...patch } : a,
        ),
      }));
    },
    [],
  );

  const resetDemo = useCallback(() => {
    const fresh = {
      clients: SEED_CLIENTS,
      mealPlans: SEED_MEAL_PLANS,
      appointments: SEED_APPOINTMENTS,
    };
    setState(fresh);
    localStorage.setItem(KEY, JSON.stringify(fresh));
  }, []);

  return {
    ...state,
    addClient,
    updateClient,
    deleteClient,
    addMealPlan,
    deleteMealPlan,
    addAppointment,
    updateAppointment,
    resetDemo,
  };
}
