import type { Metadata } from "next";
import { FormPage } from "@/components/FormPage";
import { CompanyForm } from "@/components/form/CompanyForm";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Hire a forward-deployed engineer",
  description: "Tell us what needs deploying. We send a shortlist of engineers who have shipped similar work, each with a fit label and a reason.",
  path: "/hire",
});

export default function HirePage() {
  return (
    <FormPage
      eyebrow="Hire an FDE"
      title="Tell us the deployment."
      intro="About five minutes. The more specific you are about the work, the better the shortlist."
      steps={[
        "We read every request ourselves and reply by email.",
        "We agree what the role needs with you: the work, the overlap, the engagement.",
        "You get a shortlist, each engineer with a fit label and a written reason.",
      ]}
      note={
        <>
          <strong className="font-semibold text-ink">No charge before you meet someone you want.</strong> We agree terms with
          you before any introduction.
        </>
      }
    >
      <CompanyForm />
    </FormPage>
  );
}
