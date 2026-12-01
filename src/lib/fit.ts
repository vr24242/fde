/**
 * The fit rubric a person uses in /admin to label an engineer for a role. Shown on the public site too,
 * so engineers and companies know what each label means. Labels are set by a person, never by AI.
 */
export const fitLevels = [
  {
    value: "STRONG",
    label: "Strong fit",
    meaning: "Has shipped the same kind of deployment, on the same stack, with the overlap the company needs.",
  },
  {
    value: "GOOD",
    label: "Good fit",
    meaning: "Has shipped something close: a similar integration or customer, or the same stack in a different setting.",
  },
  {
    value: "FAIR",
    label: "Fair fit",
    meaning: "Strong engineer with relevant pieces, but one clear gap the company should know about up front.",
  },
] as const;

export type FitValue = (typeof fitLevels)[number]["value"];

export function fitLabel(value: string | null | undefined): string {
  return fitLevels.find((f) => f.value === value)?.label ?? "Not rated";
}
