import { site } from "@/lib/site";

/** A bracket around a dot: an engineer placed inside the customer's stack. */
export function LogoMark({ className = "size-7", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const c = tone === "dark" ? "#0a0a0a" : "#ffffff";
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" fill={c} />
      <path d="M12 9.5H9.5v13H12M20 9.5h2.5v13H20" fill="none" stroke={tone === "dark" ? "#fff" : "#0a0a0a"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="2.6" fill={tone === "dark" ? "#fff" : "#0a0a0a"} />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark tone={tone} />
      <span aria-hidden="true" className={`text-[1.05rem] leading-none font-semibold tracking-[-0.04em] ${tone === "dark" ? "text-black" : "text-white"}`}>
        {site.wordmark}
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
