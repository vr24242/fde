"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { companyRequestSchema } from "@/contracts/company-request";
import { engagementOptions, stackOptions, stageOptions, startByOptions, usOverlapOptions } from "@/contracts/options";
import { ChipGroup, Honeypot, Section, TextArea, TextField, Tick } from "./Fields";
import { Sent } from "./Sent";
import { SubmitBar } from "./SubmitBar";
import { useFormSubmit } from "./useFormSubmit";

/** Company request (/hire). */
export function CompanyForm() {
  const { status, errors, formError, submitted, onSubmit, clearError, reset } = useFormSubmit(
    companyRequestSchema,
    "/api/company-requests",
  );

  if (status === "sent" && submitted) {
    return (
      <Sent title={`Thanks, ${submitted.name.split(" ")[0]}.`} onAgain={reset} againLabel="Send another request">
        <p>
          We have your request for {submitted.companyName}. We will reply by email, usually with a few questions about the
          deployment before we send a shortlist.
        </p>
      </Sent>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-8">
      <Honeypot />
      <Section title="You and your company">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="name" label="Your name" autoComplete="name" error={errors.name} onChange={clearError} />
          <TextField name="title" label="Your role" placeholder="Founder, CTO, Head of Solutions" autoComplete="organization-title" error={errors.title} onChange={clearError} />
          <TextField name="email" label="Work email" type="email" autoComplete="email" error={errors.email} onChange={clearError} />
          <TextField name="companyName" label="Company" autoComplete="organization" error={errors.companyName} onChange={clearError} />
        </div>
        <TextField name="website" label="Website" inputMode="url" placeholder="yourcompany.com" error={errors.website} onChange={clearError} />
        <ChipGroup name="stage" label="Stage" options={stageOptions} error={errors.stage} onChange={clearError} />
      </Section>

      <Section title="The deployment">
        <div data-field="need">
          <label htmlFor="need" className="label">
            What does the engineer need to deploy, and for whom?
          </label>
          <textarea
            id="need"
            name="need"
            rows={5}
            maxLength={1500}
            className="field resize-y"
            placeholder="e.g. Integrate our agent with enterprise customers' CRMs and ticketing tools, run pilots on-site with 3 customers, feed issues back to product."
            aria-invalid={errors.need ? true : undefined}
            aria-describedby={errors.need ? "need-error" : undefined}
            onChange={() => clearError("need")}
          />
          {errors.need && (
            <p id="need-error" className="error">
              {errors.need}
            </p>
          )}
        </div>
        <ChipGroup name="stack" label="Skills it needs" hint="Pick all that apply." options={stackOptions} multiple error={errors.stack} onChange={clearError} />
      </Section>

      <Section title="How you'd like to work">
        <ChipGroup name="engagement" label="Engagement" options={engagementOptions} error={errors.engagement} onChange={clearError} />
        <ChipGroup name="usOverlap" label="Overlap with US working hours" options={usOverlapOptions} error={errors.usOverlap} onChange={clearError} />
        <ChipGroup name="startBy" label="Start" options={startByOptions} error={errors.startBy} onChange={clearError} />
        <TextField name="budget" label="Budget or rate range" optional placeholder="e.g. $6–9k a month" error={errors.budget} onChange={clearError} maxLength={120} />
        <TextArea name="note" label="Anything else" error={errors.note} onChange={clearError} />
      </Section>

      <Tick
        name="consent"
        label={
          <>
            I agree that {site.name} stores these details to respond to this request, as set out in the{" "}
            <Link href="/privacy" className="link" target="_blank">
              privacy notice
            </Link>
            .
          </>
        }
        error={errors.consent}
        onChange={clearError}
      />

      <SubmitBar sending={status === "sending"} label="Send request" formError={formError} />
    </form>
  );
}
