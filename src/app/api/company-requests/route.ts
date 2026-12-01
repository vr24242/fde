import { companyRequestSchema } from "@/contracts/company-request";
import { CONSENT_VERSION } from "@/contracts/fields";
import { db } from "@/lib/db";
import { handleFormPost } from "@/lib/form-endpoint";
import { notifyNewSubmission } from "@/lib/notify";

/** POST /api/company-requests: a company asks for a forward-deployed engineer. */
export async function POST(request: Request) {
  return handleFormPost(request, {
    kind: "company-request",
    schema: companyRequestSchema,
    save: async (d) => {
      await db().companyRequest.create({
        data: {
          name: d.name,
          title: d.title,
          email: d.email,
          companyName: d.companyName,
          website: d.website,
          stage: d.stage,
          need: d.need,
          stack: d.stack,
          engagement: d.engagement,
          usOverlap: d.usOverlap,
          startBy: d.startBy,
          budget: d.budget,
          note: d.note,
          consentVersion: CONSENT_VERSION,
        },
      });
    },
    notify: (d) =>
      notifyNewSubmission(
        `New FDE request: ${d.companyName} (${d.name})`,
        [
          ["Name", `${d.name}, ${d.title}`],
          ["Email", d.email],
          ["Company", `${d.companyName} (${d.website})`],
          ["Stage", d.stage],
          ["What needs deploying", d.need],
          ["Stack", d.stack.join(", ")],
          ["Engagement", d.engagement],
          ["US overlap", d.usOverlap],
          ["Start", d.startBy],
          ["Budget", d.budget],
          ["Note", d.note],
        ],
        d.email,
      ),
  });
}
