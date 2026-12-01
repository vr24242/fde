"use client";

import { useActionState } from "react";
import { engagementOptions, stackOptions, usOverlapOptions } from "@/contracts/options";
import { createRole, type RoleFormState } from "../actions";

const initial: RoleFormState = { ok: false, errors: {}, message: "" };

function Err({ e }: { e?: string }) {
  return e ? <p className="error">{e}</p> : null;
}

/** Creates a role. Defaults come from the company request it was opened from, if any. */
export function RoleForm({ request }: { request?: { id: string; companyName: string; stage: string; need: string; stack: string[]; engagement: string; usOverlap: string } }) {
  const [state, action, pending] = useActionState(createRole, initial);
  const e = state.errors;
  return (
    <form action={action} key={state.ok ? state.message : "form"} className="tile grid gap-4 p-5">
      <h2 className="text-xl font-semibold tracking-tight">New role{request ? ` for ${request.companyName}` : ""}</h2>
      <input type="hidden" name="companyRequestId" value={request?.id ?? ""} />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-semibold">
          Title
          <input name="title" className="field mt-1" placeholder="Forward-deployed engineer, CRM integrations" />
          <Err e={e.title} />
        </label>
        <label className="text-sm font-semibold">
          Company label (shown publicly, no name)
          <input name="companyLabel" className="field mt-1" defaultValue={request ? `${request.stage} startup` : ""} />
          <Err e={e.companyLabel} />
        </label>
      </div>
      <label className="text-sm font-semibold">
        Summary
        <textarea name="summary" rows={5} className="field mt-1 resize-y" defaultValue={request?.need ?? ""} />
        <Err e={e.summary} />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">Skills</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {stackOptions.map((s) => (
            <label key={s} className="chip min-h-9 text-sm">
              <input type="checkbox" name="stack" value={s} defaultChecked={request?.stack.includes(s)} />
              {s}
            </label>
          ))}
        </div>
        <Err e={e.stack} />
      </fieldset>
      <div className="grid gap-4 md:grid-cols-4">
        <label className="text-sm font-semibold">
          Engagement
          <select name="engagement" className="field mt-1 min-h-10 py-2" defaultValue={request?.engagement ?? engagementOptions[0]}>
            {engagementOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
          <Err e={e.engagement} />
        </label>
        <label className="text-sm font-semibold">
          Location
          <input name="location" className="field mt-1" defaultValue="Remote" />
          <Err e={e.location} />
        </label>
        <label className="text-sm font-semibold">
          US overlap
          <select name="usOverlap" className="field mt-1 min-h-10 py-2" defaultValue={request?.usOverlap ?? usOverlapOptions[2]}>
            {usOverlapOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
          <Err e={e.usOverlap} />
        </label>
        <label className="text-sm font-semibold">
          Publish
          <select name="status" className="field mt-1 min-h-10 py-2" defaultValue="DRAFT">
            <option value="DRAFT">Save as draft</option>
            <option value="OPEN">Open now (public)</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-black min-h-10" disabled={pending}>
          {pending ? "Saving…" : "Create role"}
        </button>
        <p role="status" className={`text-sm font-semibold ${state.ok ? "text-strong" : "text-[#c8102e]"}`}>
          {state.message}
        </p>
      </div>
    </form>
  );
}
