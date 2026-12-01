"use client";

import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** Confirmation shown in place of a form. Brings itself into view and takes focus, so phones and screen readers see it. */
export function Sent({ title, children, onAgain, againLabel }: { title: string; children: ReactNode; onAgain: () => void; againLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="tile flex scroll-mt-24 flex-col items-start p-7 outline-none sm:p-10">
      <CircleCheck className="size-12 text-[#15803d]" aria-hidden="true" />
      <h2 className="h-section mt-5">{title}</h2>
      <div className="mt-4 max-w-lg space-y-3 text-ink-2">{children}</div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href="/" className="btn btn-black">
          Back to the home page
        </Link>
        <button type="button" onClick={onAgain} className="link">
          {againLabel}
        </button>
      </div>
    </div>
  );
}
