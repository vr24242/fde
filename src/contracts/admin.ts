import { z } from "zod";
import { manyOf, optionalText, requiredText } from "./fields";
import { engagementOptions, stackOptions, usOverlapOptions } from "./options";

/** Inputs for the /admin server actions. Each action parses its FormData with one of these. */

const id = z.string().trim().min(1, "Missing id").max(40);

export const engineerStatuses = ["NEW", "REVIEWING", "APPROVED", "REJECTED"] as const;
export const fitValues = ["STRONG", "GOOD", "FAIR"] as const;
export const requestStatuses = ["NEW", "QUALIFIED", "SHORTLIST_SENT", "WON", "LOST"] as const;
export const roleStatuses = ["DRAFT", "OPEN", "CLOSED"] as const;

export const engineerUpdateSchema = z.object({
  id,
  status: z.enum(engineerStatuses),
  /** Empty string clears the label. */
  fit: z.union([z.enum(fitValues), z.literal("")]),
  adminNotes: optionalText(2000),
});

export const requestUpdateSchema = z.object({
  id,
  status: z.enum(requestStatuses),
  adminNotes: optionalText(2000),
});

export const roleCreateSchema = z.object({
  title: requiredText("Add a role title", 100),
  companyLabel: requiredText("Describe the company without naming it, e.g. Seed-stage AI startup (US)", 100),
  summary: z
    .string({ error: "Add a summary" })
    .trim()
    .min(40, "Write at least a few sentences: what they'll deploy and for whom")
    .max(3000, "Please keep this under 3,000 characters"),
  stack: manyOf(stackOptions, "Pick at least one area"),
  engagement: z.enum(engagementOptions, { error: "Pick an engagement" }),
  location: requiredText("Add a location, e.g. Remote (India)", 80),
  usOverlap: z.enum(usOverlapOptions, { error: "Pick the overlap" }),
  status: z.enum(["DRAFT", "OPEN"]),
  companyRequestId: z.string().trim().max(40).optional().default(""),
});

export const roleStatusSchema = z.object({ id, status: z.enum(roleStatuses) });

export type RoleCreate = z.output<typeof roleCreateSchema>;
