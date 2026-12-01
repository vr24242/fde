/** A numbered row of steps, used for both the company and engineer journeys. */
export function Steps({ steps }: { steps: readonly { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="bg-white p-6">
          <span className="font-mono text-sm text-muted">0{i + 1}</span>
          <h3 className="h-card mt-6">{s.title}</h3>
          <p className="mt-2 text-[0.97rem] text-ink-2">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
