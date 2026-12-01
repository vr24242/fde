"use client";

import type { InputHTMLAttributes, ReactNode } from "react";

/** Small, accessible building blocks for the forms. Each shows its own error. */

type Common = { name: string; label: ReactNode; error?: string; hint?: ReactNode; onChange?: (name: string) => void };

const describedBy = (name: string, error?: string, hint?: ReactNode) =>
  [error ? `${name}-error` : null, hint ? `${name}-hint` : null].filter(Boolean).join(" ") || undefined;

function ErrorText({ name, error }: { name: string; error?: string }) {
  return error ? (
    <p id={`${name}-error`} className="error">
      {error}
    </p>
  ) : null;
}

export function TextField({
  name,
  label,
  error,
  hint,
  onChange,
  optional,
  ...input
}: Common & { optional?: boolean } & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "onChange">) {
  return (
    <div data-field={name}>
      <label htmlFor={name} className="label">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        aria-required={optional ? undefined : true}
        onChange={() => onChange?.(name)}
        {...input}
      />
      {hint && (
        <p id={`${name}-hint`} className="hint">
          {hint}
        </p>
      )}
      <ErrorText name={name} error={error} />
    </div>
  );
}

export function TextArea({ name, label, error, hint, onChange, placeholder }: Common & { placeholder?: string }) {
  return (
    <div data-field={name}>
      <label htmlFor={name} className="label">
        {label} <span className="font-normal text-muted">(optional)</span>
      </label>
      <textarea
        id={name}
        name={name}
        rows={4}
        maxLength={1000}
        placeholder={placeholder}
        className="field resize-y"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        onChange={() => onChange?.(name)}
      />
      {hint && (
        <p id={`${name}-hint`} className="hint">
          {hint}
        </p>
      )}
      <ErrorText name={name} error={error} />
    </div>
  );
}

/** A group of tap-friendly chips backed by real radio buttons (one choice) or checkboxes (several). */
export function ChipGroup({
  name,
  label,
  error,
  hint,
  onChange,
  options,
  multiple = false,
  optional = false,
}: Common & { options: readonly { value: string; label: string }[] | readonly string[]; multiple?: boolean; optional?: boolean }) {
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  return (
    <fieldset data-field={name} aria-describedby={describedBy(name, error, hint)}>
      <legend className="label">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </legend>
      {hint && (
        <p id={`${name}-hint`} className="-mt-0.5 mb-2.5 text-[0.82rem] text-muted">
          {hint}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <label key={item.value} className={`chip ${error ? "border-[#c8102e]" : ""}`}>
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={item.value}
              aria-invalid={error ? true : undefined}
              onChange={() => onChange?.(name)}
            />
            {item.label}
          </label>
        ))}
      </div>
      <ErrorText name={name} error={error} />
    </fieldset>
  );
}

/** A required tick box, for attestations and consent. */
export function Tick({ name, label, error, onChange }: Common) {
  return (
    <div data-field={name}>
      <label className="tick" data-invalid={error ? true : undefined}>
        <input
          type="checkbox"
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          aria-required
          onChange={() => onChange?.(name)}
        />
        <span>{label}</span>
      </label>
      <ErrorText name={name} error={error} />
    </div>
  );
}

/** Hidden honeypot field, invisible to people and assistive tech. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="website_url">Leave this empty</label>
      <input id="website_url" name="website_url" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-7 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-5 grid gap-5">{children}</div>
    </section>
  );
}
