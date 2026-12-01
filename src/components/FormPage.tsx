import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Two-column page around a form: what happens next on the left, the form on the right. */
export function FormPage({
  eyebrow,
  title,
  intro,
  steps,
  note,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  steps: string[];
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main" className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h-section mt-3">{title}</h1>
          <p className="sub mt-4">{intro}</p>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
                <span className="text-ink-2">{s}</span>
              </li>
            ))}
          </ol>
          {note && <p className="mt-8 rounded-2xl bg-smoke p-5 text-[0.95rem] text-ink-2">{note}</p>}
        </div>
        <div className="tile p-5 sm:p-8">{children}</div>
      </main>
      <Footer />
    </>
  );
}
