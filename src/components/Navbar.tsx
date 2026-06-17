import Link from "next/link";
import { Compass } from "lucide-react";

const links = [
  { href: "/", label: "Browse" },
  { href: "/upload", label: "Upload" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin/review", label: "Review queue" },
];

export default function Navbar() {
  return (
    <header className="border-b border-line bg-paper-raised">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/" className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-stake" strokeWidth={1.75} />
          <span
            className="text-[18px] font-semibold tracking-tight text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            PlanHub
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/upload"
            className="rounded-sm bg-stake px-3.5 py-1.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Submit work
          </Link>
        </nav>
      </div>
    </header>
  );
}
