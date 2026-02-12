type Habit = {
  name: string;
  target: string;
  status: "on-track" | "needs-focus";
  streak: number;
};

const habits: Habit[] = [
  { name: "Sleep", target: "6.5–8h/night", status: "on-track", streak: 0 },
  { name: "Gym", target: "3–5 sessions/week", status: "needs-focus", streak: 0 },
  { name: "Nutrition", target: "2+ meals/day (3 preferred)", status: "needs-focus", streak: 0 },
];

const todayPlan = [
  "Morning check-in (9:00 AM)",
  "Work sprint window (9:00 AM – 5:00 PM)",
  "Optional momentum nudge (3:00 PM)",
  "Evening reflection (9:00 PM)",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-6 md:p-10">
        <header className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          <p className="text-sm uppercase tracking-widest text-zinc-400">Consistency Copilot</p>
          <h1 className="mt-2 text-3xl font-bold">BodyCraft Performance Dashboard</h1>
          <p className="mt-2 text-zinc-300">
            Sleep. Gym. Nutrition. Daily momentum with streaks + progress loops.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {habits.map((habit) => (
            <article key={habit.name} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
              <p className="text-xs uppercase tracking-wide text-zinc-400">Core Habit</p>
              <h2 className="mt-1 text-xl font-semibold">{habit.name}</h2>
              <p className="mt-2 text-sm text-zinc-300">Target: {habit.target}</p>
              <p className="mt-3 text-sm">
                Status:{" "}
                <span className={habit.status === "on-track" ? "text-emerald-400" : "text-amber-400"}>
                  {habit.status === "on-track" ? "On track" : "Needs focus"}
                </span>
              </p>
              <p className="mt-1 text-sm text-zinc-400">Current streak: {habit.streak} days</p>
            </article>
          ))}
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-lg font-semibold">Today’s Flow</h3>
            <ul className="mt-3 space-y-2 text-zinc-300">
              {todayPlan.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-lg font-semibold">XP System (v1)</h3>
            <ul className="mt-3 space-y-2 text-zinc-300">
              <li>• +20 XP: hit sleep target</li>
              <li>• +20 XP: hit nutrition minimum</li>
              <li>• +30 XP: gym day completed</li>
              <li>• +15 XP: daily check-in completed</li>
              <li>• -10 XP: skipped check-in without reason</li>
            </ul>
          </article>
        </section>
      </div>
    </main>
  );
}
