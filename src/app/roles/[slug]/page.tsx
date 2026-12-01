import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RoleMeta } from "@/components/RoleCard";
import { openRole } from "@/lib/roles";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/roles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const role = await openRole(slug);
  if (!role) return { title: "Role not found", robots: { index: false } };
  return pageMeta({
    title: `${role.title} · ${role.companyLabel}`,
    description: role.summary.slice(0, 155),
    path: `/roles/${role.slug}`,
  });
}

async function RoleDetail({ params }: { params: PageProps<"/roles/[slug]">["params"] }) {
  const { slug } = await params;
  const role = await openRole(slug);
  if (!role) notFound();
  return (
    <article>
      <p className="eyebrow">{role.companyLabel}</p>
      <h1 className="h-section mt-3">{role.title}</h1>
      <div className="mt-4">
        <RoleMeta role={role} />
      </div>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {role.stack.map((s) => (
          <span key={s} className="chip-static">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-10 max-w-2xl space-y-4 text-lg whitespace-pre-line text-ink-2">{role.summary}</div>
      <div className="mt-10 rounded-3xl bg-smoke p-6 sm:p-8">
        <h2 className="h-card">Apply with proof of work</h2>
        <p className="mt-2 max-w-xl text-ink-2">
          One application covers this role and others that fit. The company is named once you are shortlisted, and nothing is
          shared without your OK.
        </p>
        <Link href={`/join?role=${encodeURIComponent(role.slug)}`} className="btn btn-black mt-6">
          Apply for this role <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function RolePage({ params }: PageProps<"/roles/[slug]">) {
  return (
    <>
      <Header />
      <main id="main" className="shell py-14 sm:py-20">
        <Link href="/roles" className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-black">
          <ArrowLeft className="size-4" aria-hidden="true" /> All open roles
        </Link>
        <Suspense fallback={<p className="text-muted">Loading role…</p>}>
          <RoleDetail params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
