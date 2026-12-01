"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { useSearchParams } from "next/navigation";
import { engineerApplicationSchema } from "@/contracts/engineer-application";
import {
  availabilityOptions,
  customerFacingOptions,
  stackOptions,
  startWhenOptions,
  usOverlapOptions,
  yearsBands,
} from "@/contracts/options";
import { ChipGroup, Honeypot, Section, TextArea, TextField, Tick } from "./Fields";
import { Sent } from "./Sent";
import { SubmitBar } from "./SubmitBar";
import { useFormSubmit } from "./useFormSubmit";

function ProofSlot({ n, errors, clear }: { n: 1 | 2 | 3; errors: Record<string, string>; clear: (name: string) => void }) {
  const optional = n > 1;
  return (
    <div className="grid gap-4 rounded-2xl border border-line p-4 sm:p-5">
      <p className="eyebrow">
        Proof {n}
        {optional ? " · optional" : ""}
      </p>
      <TextField
        name={`proof${n}Title`}
        label="What did you ship?"
        optional={optional}
        placeholder="e.g. Salesforce sync for a logistics customer"
        error={errors[`proof${n}Title`]}
        onChange={clear}
        maxLength={120}
      />
      <TextField
        name={`proof${n}Url`}
        label="Link"
        optional
        placeholder="Repo, demo, write-up or the live product"
        hint="Skip it if the work is private. Describe it below instead."
        error={errors[`proof${n}Url`]}
        onChange={clear}
        inputMode="url"
      />
      <div data-field={`proof${n}Shipped`}>
        <label htmlFor={`proof${n}Shipped`} className="label">
          What you built and what changed for the customer{" "}
          {optional && <span className="font-normal text-muted">(optional)</span>}
        </label>
        <textarea
          id={`proof${n}Shipped`}
          name={`proof${n}Shipped`}
          rows={3}
          maxLength={600}
          className="field resize-y"
          aria-invalid={errors[`proof${n}Shipped`] ? true : undefined}
          aria-describedby={errors[`proof${n}Shipped`] ? `proof${n}Shipped-error` : undefined}
          onChange={() => clear(`proof${n}Shipped`)}
          placeholder="Your part, the stack, and the result. Two or three sentences is plenty."
        />
        {errors[`proof${n}Shipped`] && (
          <p id={`proof${n}Shipped-error`} className="error">
            {errors[`proof${n}Shipped`]}
          </p>
        )}
      </div>
    </div>
  );
}

/** Engineer application (/join). Reads ?role=<slug> when someone applies from an open role. */
export function EngineerForm() {
  const roleSlug = useSearchParams().get("role") ?? "";
  const { status, errors, formError, submitted, onSubmit, clearError, reset } = useFormSubmit(
    engineerApplicationSchema,
    "/api/engineers",
  );

  if (status === "sent" && submitted) {
    return (
      <Sent title={`Thanks, ${submitted.name.split(" ")[0]}.`} onAgain={reset} againLabel="Send another application">
        <p>We read every application ourselves. If your work fits the roles we are filling, we will email you to set up a short call.</p>
        <p>
          Meanwhile, <Link href="/roles" className="link">see the open roles</Link>.
        </p>
      </Sent>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-8">
      <Honeypot />
      <input type="hidden" name="roleSlug" value={roleSlug} />
      {roleSlug && (
        <p className="rounded-xl bg-smoke px-4 py-3 text-[0.93rem] text-ink-2">
          Applying for <strong className="text-ink">{roleSlug.replace(/-[a-z0-9]{6}$/, "").replace(/-/g, " ")}</strong>.
          We will also consider you for other roles that fit.
        </p>
      )}

      <Section title="About you">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="name" label="Full name" autoComplete="name" error={errors.name} onChange={clearError} />
          <TextField name="email" label="Email" type="email" autoComplete="email" error={errors.email} onChange={clearError} />
          <TextField name="city" label="City" autoComplete="address-level2" error={errors.city} onChange={clearError} />
          <TextField name="country" label="Country" autoComplete="country-name" error={errors.country} onChange={clearError} />
        </div>
        <TextField
          name="phone"
          label="Phone"
          type="tel"
          optional
          autoComplete="tel"
          placeholder="+91 98765 43210"
          error={errors.phone}
          onChange={clearError}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="linkedinUrl" label="LinkedIn" inputMode="url" placeholder="linkedin.com/in/you" error={errors.linkedinUrl} onChange={clearError} />
          <TextField name="githubUrl" label="GitHub" optional inputMode="url" placeholder="github.com/you" error={errors.githubUrl} onChange={clearError} />
        </div>
        <TextField
          name="portfolioUrl"
          label="Portfolio or personal site"
          optional
          inputMode="url"
          error={errors.portfolioUrl}
          onChange={clearError}
        />
      </Section>

      <Section title="Your work">
        <ChipGroup name="yearsBand" label="Years building software" options={yearsBands} error={errors.yearsBand} onChange={clearError} />
        <ChipGroup
          name="stack"
          label="Where you're strongest"
          hint="Pick all that apply."
          options={stackOptions}
          multiple
          error={errors.stack}
          onChange={clearError}
        />
        <ChipGroup
          name="customerFacing"
          label="Have you worked directly with customers?"
          options={customerFacingOptions}
          error={errors.customerFacing}
          onChange={clearError}
        />
      </Section>

      <Section title="Proof of work">
        <p className="-mt-2 text-[0.95rem] text-ink-2">
          This is what we vet on. One is enough to apply; three gives us more to match on.
        </p>
        <ProofSlot n={1} errors={errors} clear={clearError} />
        <ProofSlot n={2} errors={errors} clear={clearError} />
        <ProofSlot n={3} errors={errors} clear={clearError} />
      </Section>

      <Section title="How you want to work">
        <ChipGroup name="availability" label="Engagement" options={availabilityOptions} error={errors.availability} onChange={clearError} />
        <ChipGroup name="startWhen" label="Could start" options={startWhenOptions} error={errors.startWhen} onChange={clearError} />
        <ChipGroup
          name="usOverlap"
          label="Overlap with US working hours"
          options={usOverlapOptions}
          error={errors.usOverlap}
          onChange={clearError}
        />
        <TextArea name="note" label="Anything else we should know" error={errors.note} onChange={clearError} />
      </Section>

      <Section title="Privacy">
        <label className="tick">
          <input type="checkbox" name="shareProfile" />
          <span>
            Share my profile with companies you have checked, for roles that fit my work. You will still ask me before any
            introduction.
          </span>
        </label>
        <Tick
          name="consent"
          label={
            <>
              I agree that {site.name} stores these details to review my application and contact me about roles, as set out in
              the{" "}
              <Link href="/privacy" className="link" target="_blank">
                privacy notice
              </Link>
              .
            </>
          }
          error={errors.consent}
          onChange={clearError}
        />
      </Section>

      <SubmitBar sending={status === "sending"} label="Send application" formError={formError} />
    </form>
  );
}
