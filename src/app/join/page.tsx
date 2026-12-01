import type { Metadata } from "next";
import { Suspense } from "react";
import { FormPage } from "@/components/FormPage";
import { EngineerForm } from "@/components/form/EngineerForm";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Join as a forward-deployed engineer",
  description: "Apply once with up to three things you have shipped. Hear about FDE roles only when your work fits. Free for engineers.",
  path: "/join",
});

export default function JoinPage() {
  return (
    <FormPage
      eyebrow="Join the network"
      title="Show us what you've shipped."
      intro="Free, always. About ten minutes, most of it describing your work."
      steps={[
        "We read every application ourselves.",
        "If your work fits the roles we're filling, we set up a short call about one of your deployments.",
        "You hear about a role only when it fits, and nothing goes to a company without your OK.",
      ]}
      note={
        <>
          <strong className="font-semibold text-ink">Private by default.</strong> Your profile stays with us unless you choose to
          share it with checked companies.
        </>
      }
    >
      <Suspense fallback={<p className="text-muted">Loading the form…</p>}>
        <EngineerForm />
      </Suspense>
    </FormPage>
  );
}
