import Link from "next/link";

/** Status tabs for an admin list. "all" shows everything. */
export function StatusFilter({ base, current, statuses }: { base: string; current: string; statuses: readonly string[] }) {
  const items = ["all", ...statuses];
  return (
    <nav aria-label="Filter by status" className="mb-5 flex flex-wrap gap-1.5">
      {items.map((s) => (
        <Link
          key={s}
          href={s === "all" ? base : `${base}?status=${s}`}
          aria-current={current === s ? "page" : undefined}
          className={`rounded-full border px-3 py-1 text-sm font-medium ${current === s ? "border-black bg-black text-white" : "border-line-2 bg-white text-ink-2 hover:border-black"}`}
        >
          {s === "all" ? "All" : s.replace("_", " ").toLowerCase()}
        </Link>
      ))}
    </nav>
  );
}

/** Reads ?status= and returns it only if it is one of the allowed values. */
export function pickStatus<T extends string>(value: string | string[] | undefined, statuses: readonly T[]): T | undefined {
  return typeof value === "string" && (statuses as readonly string[]).includes(value) ? (value as T) : undefined;
}
