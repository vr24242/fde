import { BadgeCheck, ExternalLink, GitBranch } from "lucide-react";
import { fitLevels } from "@/lib/fit";

/**
 * Illustrations of the product: an engineer profile and a shortlist. They are labelled as examples on the page,
 * so no one mistakes them for real people or real placements.
 */

function FitPill({ value }: { value: "STRONG" | "GOOD" | "FAIR" }) {
  const label = fitLevels.find((f) => f.value === value)!.label;
  return <span className={`fit-${value} inline-flex items-center rounded-full px-2.5 py-1 text-[0.78rem] font-semibold`}>{label}</span>;
}

export function FigCaption({ n, children }: { n: string; children: string }) {
  return (
    <p className="eyebrow mb-3 flex items-center justify-between px-1">
      <span>Fig {n}</span>
      <span className="normal-case tracking-normal">{children}</span>
    </p>
  );
}

export function ProfileFigure() {
  return (
    <figure className="fig">
      <FigCaption n="0.1">Example profile, not a real person</FigCaption>
      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_24px_60px_-36px_rgba(0,0,0,0.35)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-black text-sm font-semibold text-white" aria-hidden="true">
              EA
            </span>
            <div>
              <p className="font-semibold">Engineer A</p>
              <p className="text-sm text-muted">Bengaluru · 4+ hours US overlap · 6–9 years</p>
            </div>
          </div>
          <FitPill value="STRONG" />
        </div>
        <p className="eyebrow mt-5 mb-2">Shipped</p>
        <ul className="space-y-2.5">
          {[
            ["Two-way CRM sync for a logistics customer", "Ops stopped re-keying orders; live in 6 weeks."],
            ["SSO and audit logs for 4 enterprise tenants", "Unblocked the security review on a renewal."],
          ].map(([title, what]) => (
            <li key={title} className="rounded-xl border border-line p-3">
              <p className="flex items-center gap-1.5 text-[0.93rem] font-semibold">
                <BadgeCheck className="size-4 text-strong" aria-hidden="true" /> {title}
              </p>
              <p className="mt-0.5 text-[0.88rem] text-ink-2">{what}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["Python", "APIs and integrations", "Auth, SSO and security"].map((s) => (
            <span key={s} className="chip-static">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-4 flex gap-4 border-t border-line pt-3 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="size-4" aria-hidden="true" /> 3 public repos linked
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ExternalLink className="size-4" aria-hidden="true" /> Case write-up
          </span>
        </div>
      </div>
    </figure>
  );
}

export function ShortlistFigure() {
  const rows: { name: string; fit: "STRONG" | "GOOD" | "FAIR"; why: string }[] = [
    { name: "Engineer A", fit: "STRONG", why: "Shipped the same CRM integration for a similar customer; 4+ hours overlap." },
    { name: "Engineer B", fit: "GOOD", why: "Built a comparable data pipeline on your stack, for a different industry." },
    { name: "Engineer C", fit: "FAIR", why: "Strong on your stack; has not yet led a customer-facing rollout." },
  ];
  return (
    <figure className="fig">
      <FigCaption n="0.2">Example shortlist</FigCaption>
      <div className="rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-36px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between px-3 pt-2 pb-3">
          <p className="font-semibold">Forward-deployed engineer · CRM integrations</p>
          <span className="text-sm text-muted">3 engineers</span>
        </div>
        <ul className="divide-y divide-line">
          {rows.map((r) => (
            <li key={r.name} className="grid gap-1 px-3 py-3 sm:grid-cols-[8rem_1fr] sm:items-start sm:gap-4">
              <div className="flex items-center justify-between gap-2 sm:block">
                <p className="font-semibold">{r.name}</p>
                <div className="sm:mt-1.5">
                  <FitPill value={r.fit} />
                </div>
              </div>
              <p className="text-[0.92rem] text-ink-2">{r.why}</p>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

export { FitPill };
