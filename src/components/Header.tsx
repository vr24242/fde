"use client";

import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { href: "/roles", label: "Open roles" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#fit", label: "Fit labels" },
  { href: "/#faq", label: "FAQ" },
];

/** Sticky white bar with a hairline under it. */
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-xl backdrop-saturate-150">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Home" className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-1.5 text-[0.92rem] font-medium text-ink-2 transition-colors hover:bg-smoke hover:text-black">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <Link href="/join" className="btn btn-ghost hidden min-h-10 px-4 text-[0.88rem] sm:inline-flex">
            Join as an engineer
          </Link>
          <Link href="/hire" className="btn btn-black hidden min-h-10 px-4 text-[0.88rem] sm:inline-flex">
            Hire an FDE
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full hover:bg-smoke md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="shell border-t border-line pb-5 md:hidden">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center justify-between border-b border-line text-xl font-semibold tracking-tight">
                  {item.label} <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2">
            <Link href="/hire" onClick={() => setOpen(false)} className="btn btn-black">
              Hire an FDE
            </Link>
            <Link href="/join" onClick={() => setOpen(false)} className="btn btn-ghost">
              Join as an engineer
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
