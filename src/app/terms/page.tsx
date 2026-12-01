import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms",
  description: `The terms for using ${site.name} as an engineer or a company.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="1 December 2026">
      <section>
        <h2>What we do</h2>
        <p>
          {site.name} introduces forward-deployed engineers to companies. We review applications and requests by hand and suggest
          matches. We are not the employer of any engineer, and any engagement is agreed directly between the company and the
          engineer, or under a separate written agreement with us.
        </p>
      </section>
      <section>
        <h2>For engineers</h2>
        <ul>
          <li>Joining and being introduced is free.</li>
          <li>The work you describe must be your own, or clearly marked as a team effort with your part stated.</li>
          <li>We may decline or remove any application.</li>
        </ul>
      </section>
      <section>
        <h2>For companies</h2>
        <ul>
          <li>Fees and terms for an engagement are agreed in writing before any introduction. Nothing is charged before that.</li>
          <li>Fit labels and reasons are our honest view from the work an engineer shared. They are not a guarantee of performance; you make the hiring decision.</li>
          <li>Engineer details you receive are for this role only and must not be shared further.</li>
        </ul>
      </section>
      <section>
        <h2>Changes</h2>
        <p>We may update these terms. The date at the top shows the latest version.</p>
      </section>
    </LegalPage>
  );
}
