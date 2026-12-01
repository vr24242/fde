import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RoleCard } from "@/components/RoleCard";
import { openRoles } from "@/lib/roles";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Open forward-deployed engineer roles",
  description: "Forward-deployed engineer roles at funded startups, open now. Apply with proof of work.",
  path: "/roles",
});

async function RoleList() {
  const roles = await openRoles();
  if (roles.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line-2 p-10 text-center">
        <p className="h-card">No open roles right now.</p>
        <p className="mx-auto mt-2 max-w-md text-ink-2">
          Join the network anyway. We match engineers to new roles as they come in, and you hear about one only if it fits.
        </p>
        <Link href="/join" className="btn btn-black mt-6">
          Join the network
        </Link>
      </div>
    );
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {roles.map((r) => (
        <RoleCard key={r.slug} role={r} />
      ))}
    </ul>
  );
}

export default function RolesPage() {
  return (
    <>
      <Header />
      <main id="main" className="shell py-14 sm:py-20">
        <p className="eyebrow">Open roles</p>
        <h1 className="h-section mt-3">Roles we are filling now.</h1>
        <p className="sub mt-4 max-w-2xl">
          Companies are named once you are shortlisted. Until then each role shows the stage and where the company is based.
        </p>
        <div className="mt-10">
          <Suspense fallback={<p className="text-muted">Loading roles…</p>}>
            <RoleList />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
