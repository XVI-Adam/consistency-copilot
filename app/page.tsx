const priorities = [
  {
    title: "AI Engineer Job Prep",
    target: "90 mins",
    progress: 65,
    notes: "LeetCode + one system design note",
  },
  {
    title: "Workout Tracker App",
    target: "2 focused sprints",
    progress: 40,
    notes: "Ship auth + dashboard polish",
  },
  {
    title: "Health Baseline",
    target: "Sleep + nutrition minimum",
    progress: 80,
    notes: "Hydration + 2 meals + 7h sleep",
  },
];

const checkIns = [
  {
    time: "9:00 AM",
    label: "Morning lock-in",
    prompt: "Set 1–3 targets + single Minimum Win.",
    tone: "primary",
  },
  {
    time: "3:00 PM",
    label: "Momentum nudge",
    prompt: "If energy dropped, run a 10-minute move.",
    tone: "neutral",
  },
  {
    time: "9:00 PM",
    label: "Evening recap",
    prompt: "Report shipped work, blockers, first step for tomorrow.",
    tone: "neutral",
  },
] as const;

const xpRules = [
  "+25 XP — Completed Minimum Win",
  "+20 XP — Job prep target met",
  "+20 XP — Workout Tracker sprint done",
  "+15 XP — Morning + evening check-ins completed",
  "-10 XP — Missed check-in without reason",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto w-full max-w-6xl space-y-6 p-6 md:p-10">
        <header className="overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">Consistency Copilot</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">
            Show up daily.
            <span className="block text-indigo-300">Ship what matters.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Your accountability cockpit for focused job prep + Workout Tracker momentum.
            Keep targets clear, protect your Minimum Win, and finish each day with proof.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Badge text="Daily check-ins" />
            <Badge text="Minimum Win tracking" />
            <Badge text="Momentum nudges" />
            <Badge text="XP + streak loops" />
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-3">
          {priorities.map((item) => (
            <article key={item.title} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
              <p className="text-xs uppercase tracking-wide text-zinc-400">Today’s Priority</p>
              <h2 className="mt-2 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-zinc-300">Target: {item.target}</p>
              <div className="mt-4 h-2 w-full rounded-full bg-zinc-800">
                <div className="h-2 rounded-full bg-indigo-400" style={{ width: `${item.progress}%` }} />
              </div>
              <p className="mt-2 text-sm text-zinc-400">{item.progress}% complete</p>
              <p className="mt-3 text-sm text-zinc-300">{item.notes}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-lg font-semibold">Daily Check-In Timeline</h3>
            <div className="mt-4 space-y-3">
              {checkIns.map((item) => (
                <div
                  key={item.time}
                  className={`rounded-xl border p-4 ${
                    item.tone === "primary"
                      ? "border-indigo-500/40 bg-indigo-500/10"
                      : "border-zinc-800 bg-zinc-950/60"
                  }`}
                >
                  <p className="text-sm font-medium text-zinc-200">{item.time} · {item.label}</p>
                  <p className="mt-1 text-sm text-zinc-300">{item.prompt}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-lg font-semibold">Minimum Win</h3>
            <p className="mt-3 text-sm text-zinc-300">
              Pick one non-negotiable outcome that makes today a success.
            </p>
            <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
              <p className="text-xs uppercase tracking-wide text-emerald-300">Example</p>
              <p className="mt-2 text-sm text-emerald-100">
                Ship one Workout Tracker feature PR or complete one full interview prep block.
              </p>
            </div>
            <button
              type="button"
              className="mt-4 w-full rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
            >
              Lock In Minimum Win
            </button>
          </article>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-lg font-semibold">XP Rules</h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {xpRules.map((rule) => (
                <li key={rule}>• {rule}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-lg font-semibold">End-of-Day Debrief</h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              <li>• What shipped?</li>
              <li>• What got in your way?</li>
              <li>• What is tomorrow’s first concrete step?</li>
            </ul>
            <p className="mt-4 text-xs text-zinc-400">
              Rule: no zero days. Tiny progress counts — but it must be concrete.
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-zinc-700 bg-zinc-900/70 px-3 py-1 text-zinc-200">
      {text}
    </span>
  );
}
