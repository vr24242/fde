import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Plain reading layout for the privacy notice and terms. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="shell max-w-3xl py-14 sm:py-20">
        <h1 className="h-section">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated {updated}</p>
        <div className="mt-10 space-y-8 text-ink-2 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
