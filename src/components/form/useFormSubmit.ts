"use client";

import { useState, type FormEvent } from "react";
import type { z } from "zod";

type Status = "idle" | "sending" | "sent" | "error";

/** Fields that can hold several values (checkbox groups). Everything else is read as one value. */
const MULTI = new Set(["stack"]);

function readForm(form: HTMLFormElement): Record<string, unknown> {
  const fd = new FormData(form);
  const out: Record<string, unknown> = {};
  for (const key of new Set(fd.keys())) out[key] = MULTI.has(key) ? fd.getAll(key) : fd.get(key);
  return out;
}

function firstErrors(issues: z.core.$ZodIssue[]): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of issues) errors[String(issue.path[0] ?? "form")] ??= issue.message;
  return errors;
}

function focusField(form: HTMLFormElement, name: string | undefined) {
  if (!name) return;
  const el = form.querySelector<HTMLElement>(`[name="${CSS.escape(name)}"]`);
  el?.focus({ preventScroll: true });
  el?.closest("[data-field]")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

/**
 * Validates in the browser with the same Zod contract the API uses, then posts JSON.
 * Shared by the engineer and company forms.
 */
export function useFormSubmit<S extends z.ZodType>(schema: S, endpoint: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState<z.output<S> | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const payload = readForm(form);

    const check = schema.safeParse(payload);
    if (!check.success) {
      const next = firstErrors(check.error.issues);
      setErrors(next);
      const count = Object.keys(next).length;
      setFormError(count === 1 ? "Please fix the highlighted field." : `Please fix the ${count} highlighted fields.`);
      setStatus("error");
      focusField(form, Object.keys(next)[0]);
      return;
    }

    setErrors({});
    setFormError("");
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };
      if (!res.ok || !data.ok) {
        setErrors(data.fieldErrors ?? {});
        setFormError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        focusField(form, Object.keys(data.fieldErrors ?? {})[0]);
        return;
      }
      setSubmitted(check.data);
      setStatus("sent");
    } catch {
      setFormError("You seem to be offline. Please check your connection and try again.");
      setStatus("error");
    }
  }

  /** Clears a field's error as soon as the person changes it. */
  function clearError(name: string) {
    if (!errors[name]) return;
    const next = { ...errors };
    delete next[name];
    setErrors(next);
    // Once every highlighted field is fixed, the "please fix" banner no longer applies.
    if (Object.keys(next).length === 0) setFormError("");
  }

  return { status, errors, formError, submitted, onSubmit, clearError, reset: () => setStatus("idle") };
}
