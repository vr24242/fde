import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/companies", label: "Company requests" },
  { href: "/admin/engineers", label: "Engineers" },
  { href: "/admin/roles", label: "Roles" },
];

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-dvh bg-smoke">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
          <Link href="/admin" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <LogoMark className="size-6" /> Admin
          </Link>
          <nav aria-label="Admin" className="flex flex-wrap gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-2 hover:bg-smoke hover:text-black">
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="ml-auto text-sm text-muted hover:text-black">
            View site
          </Link>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-[90rem] px-5 py-8">
        {children}
      </main>
    </div>
  );
}
