import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { FaqList } from "@/components/sections/FaqList";
import { ProfileFigure, ShortlistFigure, FitPill } from "@/components/sections/Figures";
import { Steps } from "@/components/sections/Steps";
import { askAi, companySteps, engineerSteps, faqs, fdeWork } from "@/lib/content";
import { fitLevels } from "@/lib/fit";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: site.title, description: site.description, path: "/", absoluteTitle: true });

/** FAQ structured data, so search engines and AI answer engines can read the answers directly. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="shell grid gap-12 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow">For funded startups · Remote-first</p>
            <h1 className="h-hero mt-5">
              Forward-deployed engineers, picked on proof of work.
            </h1>
            <p className="sub mt-6 max-w-xl">
              Engineers who have already shipped inside customers&apos; stacks. Tell us the deployment and we send a shortlist,
              each engineer with a fit label and the reason behind it.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/hire" className="btn btn-black">
                Hire an FDE <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/join" className="btn btn-ghost">
                Join as an engineer
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted">Free for engineers. Companies pay nothing before meeting someone they want.</p>
          </div>
          <div>
            <ProfileFigure />
          </div>
        </section>

        {/* What an FDE does */}
        <section aria-labelledby="work-title" className="border-t border-line bg-smoke py-20 sm:py-28">
          <div className="shell">
            <p className="eyebrow">The role</p>
            <h2 id="work-title" className="h-section mt-3 max-w-3xl">
              Half engineer, half the person your customer trusts.
            </h2>
            <p className="sub mt-5 max-w-2xl">
              A forward-deployed engineer takes your product the last mile, into each customer&apos;s systems, and stays until
              it is used.
            </p>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {fdeWork.map((w) => (
                <li key={w.fig} className="tile p-6">
                  <span className="eyebrow">Fig 1.{w.fig.replace(/^0/, "")}</span>
                  <h3 className="h-card mt-8">{w.title}</h3>
                  <p className="mt-2 text-[0.97rem] text-ink-2">{w.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Companies */}
        <section id="how-it-works" aria-labelledby="how-title" className="py-20 sm:py-28">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="eyebrow">For companies</p>
                <h2 id="how-title" className="h-section mt-3">
                  A shortlist with reasons, not a pile of resumes.
                </h2>
                <p className="sub mt-5">
                  Every engineer we send comes with what they shipped, how close it is to your deployment and any gap you should
                  know about.
                </p>
                <Link href="/hire" className="btn btn-black mt-8">
                  Tell us the deployment <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <ShortlistFigure />
            </div>
            <div className="mt-14">
              <Steps steps={companySteps} />
            </div>
          </div>
        </section>

        {/* Fit labels */}
        <section id="fit" aria-labelledby="fit-title" className="border-t border-line bg-black py-20 text-white sm:py-28">
          <div className="shell">
            <p className="eyebrow text-white/60">Fit labels</p>
            <h2 id="fit-title" className="h-section mt-3 max-w-3xl">
              Three labels, each set by a person, each with a written reason.
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {fitLevels.map((f) => (
                <li key={f.value} className="rounded-3xl border border-white/15 bg-white/[0.04] p-6">
                  <FitPill value={f.value} />
                  <p className="mt-6 text-white/80">{f.meaning}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Engineers */}
        <section id="engineers" aria-labelledby="eng-title" className="py-20 sm:py-28">
          <div className="shell">
            <div className="max-w-3xl">
              <p className="eyebrow">For engineers</p>
              <h2 id="eng-title" className="h-section mt-3">
                Your shipped work is the application.
              </h2>
              <p className="sub mt-5">
                No leetcode, no resume screens. Show us up to three things you have shipped for real users, and hear about roles
                only when your work fits them.
              </p>
            </div>
            <div className="mt-12">
              <Steps steps={engineerSteps} />
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/join" className="btn btn-black">
                Join the network <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/roles" className="btn btn-ghost">
                See open roles
              </Link>
            </div>
          </div>
        </section>

        <FaqList faqs={faqs} />

        {/* Closing */}
        <section aria-labelledby="close-title" className="border-t border-line bg-smoke py-20 sm:py-28">
          <div className="shell text-center">
            <h2 id="close-title" className="h-section mx-auto max-w-3xl">
              Not sure you need an FDE yet?
            </h2>
            <p className="sub mx-auto mt-5 max-w-xl">Ask your AI assistant. The question is already typed in.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {askAi.map((a) => (
                <a key={a.name} href={a.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Ask {a.name} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-10 text-ink-2">
              Ready now?{" "}
              <Link href="/hire" className="link">
                Tell us the deployment
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
