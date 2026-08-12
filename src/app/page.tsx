import DietPlansPanel from "./DietPlansPanel";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Dietixa
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Dietitian workspace
        </h1>
        <p className="mt-3 max-w-2xl text-base text-foreground/75">
          Patient records, diet plans, and the workflows dietitians actually need —
          starting with creating and reviewing patient diet plans.
        </p>
      </header>

      <DietPlansPanel />
    </main>
  );
}
