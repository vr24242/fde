import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicRole } from "@/lib/roles";

export function RoleMeta({ role }: { role: Pick<PublicRole, "engagement" | "location" | "usOverlap"> }) {
  return (
    <p className="text-sm text-muted">
      {role.engagement} · {role.location} · US overlap: {role.usOverlap}
    </p>
  );
}

export function RoleCard({ role }: { role: PublicRole }) {
  return (
    <li>
      <Link href={`/roles/${role.slug}`} className="group tile flex flex-col gap-3 p-6 transition hover:border-black">
        <p className="eyebrow">{role.companyLabel}</p>
        <h2 className="h-card flex items-center justify-between gap-3">
          {role.title}
          <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </h2>
        <RoleMeta role={role} />
        <div className="flex flex-wrap gap-1.5">
          {role.stack.map((s) => (
            <span key={s} className="chip-static">
              {s}
            </span>
          ))}
        </div>
      </Link>
    </li>
  );
}
