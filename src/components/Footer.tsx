import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

const cols: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "For companies",
    links: [
      { href: "/hire", label: "Hire an FDE" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#fit", label: "Fit labels" },
    ],
  },
  {
    title: "For engineers",
    links: [
      { href: "/join", label: "Join the network" },
      { href: "/roles", label: "Open roles" },
      { href: "/#engineers", label: "How we vet" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#faq", label: "FAQ" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  const contactEmail = process.env.CONTACT_EMAIL;
  return (
    <footer className="border-t border-line bg-white">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[0.95rem] text-muted">{site.tagline}</p>
          {contactEmail && (
            <a href={`mailto:${contactEmail}`} className="link mt-4 inline-block text-[0.95rem]">
              {contactEmail}
            </a>
          )}
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="eyebrow mb-3">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.95rem] text-ink-2 transition-colors hover:text-black">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="shell border-t border-line py-6 text-xs text-muted">© {site.name} · Remote-first</div>
    </footer>
  );
}
