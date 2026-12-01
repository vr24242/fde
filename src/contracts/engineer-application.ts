import { z } from "zod";
import {
  honeypot,
  manyOf,
  mustTick,
  optionalPhone,
  optionalText,
  optionalTick,
  optionalUrl,
  requiredEmail,
  requiredText,
  requiredUrl,
} from "./fields";
import {
  availabilityOptions,
  customerFacingOptions,
  stackOptions,
  startWhenOptions,
  usOverlapOptions,
  yearsBands,
} from "./options";

/** Role slugs are lowercase words and digits joined by dashes (see src/lib/slug.ts). */
const roleSlug = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine((v) => v === "" || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v), "Unknown role");

/**
 * Engineer application (form at /join). Used in the browser and by POST /api/engineers.
 * Proof of work: item 1 is required; items 2 and 3 are optional, but each one that is started must be complete.
 */
export const engineerApplicationSchema = z
  .object({
    name: requiredText("Please enter your name", 80),
    email: requiredEmail,
    phone: optionalPhone,
    city: requiredText("Please enter your city", 60),
    country: requiredText("Please enter your country", 60),
    linkedinUrl: requiredUrl("Please add your LinkedIn profile"),
    githubUrl: optionalUrl,
    portfolioUrl: optionalUrl,
    yearsBand: z.enum(yearsBands, { error: "Please pick your experience" }),
    stack: manyOf(stackOptions, "Please pick at least one area you work in"),
    customerFacing: z.enum(customerFacingOptions, { error: "Please pick one" }),

    proof1Title: requiredText("Name the thing you shipped", 120),
    proof1Url: optionalUrl,
    proof1Shipped: requiredText("Say what you built and what changed for the customer", 600),
    proof2Title: optionalText(120),
    proof2Url: optionalUrl,
    proof2Shipped: optionalText(600),
    proof3Title: optionalText(120),
    proof3Url: optionalUrl,
    proof3Shipped: optionalText(600),

    availability: z.enum(availabilityOptions, { error: "Please pick how you want to work" }),
    startWhen: z.enum(startWhenOptions, { error: "Please pick when you could start" }),
    usOverlap: z.enum(usOverlapOptions, { error: "Please pick your overlap with US hours" }),
    roleSlug,
    note: optionalText(1000),
    shareProfile: optionalTick,
    consent: mustTick("Please agree so we can review your application"),
    website_url: honeypot,
  })
  .superRefine((d, ctx) => {
    for (const n of [2, 3] as const) {
      const title = d[`proof${n}Title`];
      const url = d[`proof${n}Url`];
      const shipped = d[`proof${n}Shipped`];
      const started = title !== "" || url !== "" || shipped !== "";
      if (!started) continue;
      if (title.length < 2) ctx.addIssue({ code: "custom", path: [`proof${n}Title`], message: "Name the thing you shipped" });
      if (shipped.length < 2)
        ctx.addIssue({ code: "custom", path: [`proof${n}Shipped`], message: "Say what you built and what changed" });
    }
  });

export type EngineerApplicationInput = z.input<typeof engineerApplicationSchema>;
export type EngineerApplication = z.output<typeof engineerApplicationSchema>;

/** The proof items an application holds, in order, skipping empty optional ones. */
export function proofItems(d: EngineerApplication) {
  return ([1, 2, 3] as const)
    .map((n) => ({ position: n, title: d[`proof${n}Title`], url: d[`proof${n}Url`], shipped: d[`proof${n}Shipped`] }))
    .filter((p) => p.title !== "");
}
