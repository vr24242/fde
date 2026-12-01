import { CONSENT_VERSION } from "@/contracts/fields";
import { engineerApplicationSchema, proofItems } from "@/contracts/engineer-application";
import { db } from "@/lib/db";
import { handleFormPost } from "@/lib/form-endpoint";
import { notifyNewSubmission } from "@/lib/notify";

/** POST /api/engineers: an engineer applies to the network. */
export async function POST(request: Request) {
  return handleFormPost(request, {
    kind: "engineer",
    schema: engineerApplicationSchema,
    save: async (d) => {
      await db().engineer.create({
        data: {
          name: d.name,
          email: d.email,
          phone: d.phone,
          city: d.city,
          country: d.country,
          linkedinUrl: d.linkedinUrl,
          githubUrl: d.githubUrl,
          portfolioUrl: d.portfolioUrl,
          yearsBand: d.yearsBand,
          stack: d.stack,
          customerFacing: d.customerFacing,
          availability: d.availability,
          startWhen: d.startWhen,
          usOverlap: d.usOverlap,
          roleSlug: d.roleSlug,
          note: d.note,
          shareProfile: d.shareProfile,
          consentVersion: CONSENT_VERSION,
          proofs: { create: proofItems(d) },
        },
      });
    },
    notify: (d) =>
      notifyNewSubmission(
        `New engineer application: ${d.name}`,
        [
          ["Name", d.name],
          ["Email", d.email],
          ["Location", `${d.city}, ${d.country}`],
          ["LinkedIn", d.linkedinUrl],
          ["GitHub", d.githubUrl],
          ["Experience", d.yearsBand],
          ["Stack", d.stack.join(", ")],
          ["Customer-facing", d.customerFacing],
          ...proofItems(d).map((p): [string, string] => [`Proof ${p.position}`, `${p.title}: ${p.shipped} ${p.url}`.trim()]),
          ["Availability", `${d.availability}, ${d.startWhen}`],
          ["US overlap", d.usOverlap],
          ["Applied for", d.roleSlug],
          ["Note", d.note],
        ],
        d.email,
      ),
  });
}
