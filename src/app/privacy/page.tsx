import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy notice",
  description: `What ${site.name} collects from engineers and companies, why, who sees it and how to have it deleted.`,
  path: "/privacy",
});

/** Keep in step with CONSENT_VERSION in src/contracts/fields.ts: bump it when this notice changes. */
export default function PrivacyPage() {
  const contact = process.env.CONTACT_EMAIL;
  return (
    <LegalPage title="Privacy notice" updated="1 December 2026">
      <section>
        <h2>What we collect</h2>
        <ul>
          <li>Engineers: name, email, optional phone, city and country, profile links, experience, the work you describe and how you want to work.</li>
          <li>Companies: your name, role, work email, company, website and what you need deployed.</li>
          <li>Basic server logs (IP address, browser) kept briefly to stop abuse. We do not use advertising trackers.</li>
        </ul>
      </section>
      <section>
        <h2>Why</h2>
        <p>To review applications and requests, match engineers to roles, and contact you about them. Nothing else.</p>
      </section>
      <section>
        <h2>Who sees it</h2>
        <ul>
          <li>Our team, to review and match.</li>
          <li>Engineers: a company sees your profile only if you ticked &ldquo;share my profile&rdquo;, only for a role that fits, and only after we have checked the company. No introduction goes out without your OK.</li>
          <li>Service providers that run the site for us (hosting, database, email), under contract.</li>
        </ul>
        <p className="mt-3">We never sell personal data.</p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>Until you ask us to delete it, or two years after we last heard from you, whichever comes first.</p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete your details, or withdraw consent, at any time
          {contact ? (
            <>
              {" "}by emailing <a className="link" href={`mailto:${contact}`}>{contact}</a>
            </>
          ) : (
            " by replying to any email from us"
          )}
          . We act on requests within 30 days.
        </p>
      </section>
    </LegalPage>
  );
}
