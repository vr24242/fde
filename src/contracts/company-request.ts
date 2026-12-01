import { z } from "zod";
import { honeypot, manyOf, mustTick, optionalText, requiredEmail, requiredText, requiredUrl } from "./fields";
import { engagementOptions, stackOptions, stageOptions, startByOptions, usOverlapOptions } from "./options";

/** Company request (form at /hire). Used in the browser and by POST /api/company-requests. */
export const companyRequestSchema = z.object({
  name: requiredText("Please enter your name", 80),
  title: requiredText("Please enter your role", 80),
  email: requiredEmail,
  companyName: requiredText("Please enter your company's name", 80),
  website: requiredUrl("Please add your company website"),
  stage: z.enum(stageOptions, { error: "Please pick your stage" }),
  need: z
    .string({ error: "Tell us what needs deploying" })
    .trim()
    .min(20, "A couple of sentences helps us shortlist the right people")
    .max(1500, "Please keep this under 1,500 characters"),
  stack: manyOf(stackOptions, "Please pick at least one area"),
  engagement: z.enum(engagementOptions, { error: "Please pick how you'd like to work" }),
  usOverlap: z.enum(usOverlapOptions, { error: "Please pick the overlap you need" }),
  startBy: z.enum(startByOptions, { error: "Please pick a start" }),
  budget: optionalText(120),
  note: optionalText(1000),
  consent: mustTick("Please agree so we can contact you"),
  website_url: honeypot,
});

export type CompanyRequestInput = z.input<typeof companyRequestSchema>;
export type CompanyRequest = z.output<typeof companyRequestSchema>;
