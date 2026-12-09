import type { ReactNode } from "react";
import Link from "next/link";
import { LEGAL_LINKS, LEGAL_UPDATED } from "@/lib/legal";

interface LegalPageProps {
  title: string;
  current: string;
  children: ReactNode;
}

/** Layout comun pentru paginile legale (termeni, confidențialitate, cookies). */
export default function LegalPage({ title, current, children }: LegalPageProps) {
  return (
    <main className="px-5 pb-24 pt-36 md:px-8 md:pt-44">
      <div className="mx-auto max-w-3xl">
        {/* Full page load on purpose: the home page's GSAP setup breaks on client-side navigation. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="text-sm text-muted transition-colors hover:text-accent">
          ← Înapoi la pagina principală
        </a>
        <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,4rem)] font-bold leading-[1.05] tracking-tight">
          {title}
        </h1>
        <p className="mt-4 text-sm text-muted">Ultima actualizare: {LEGAL_UPDATED}</p>

        <div className="legal-prose mt-12">{children}</div>

        <nav className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-8 text-sm" aria-label="Documente legale">
          {LEGAL_LINKS.filter((l) => l.href !== current).map((l) => (
            <Link key={l.href} href={l.href} className="text-muted transition-colors hover:text-accent">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
