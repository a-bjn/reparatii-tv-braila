import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import CookieSettingsButton from "@/components/cookies/CookieSettingsButton";
import { LEGAL_LINKS } from "@/lib/legal";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line px-5 pb-10 pt-24 md:px-8 md:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-[50rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <Reveal y={50} className="mb-20 md:mb-28">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-muted">Televizorul nu merge?</p>
          <a
            href="tel:+40729026656"
            className="group inline-block font-display text-[clamp(2.4rem,10vw,8rem)] font-bold leading-none tracking-tight transition-colors hover:text-accent"
          >
            0729 026 656
            <span className="ml-3 inline-block translate-y-0 text-accent transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>
        </Reveal>

        <div className="grid gap-10 border-t border-line pt-10 text-sm md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold text-accent">Reparații TV Brăila</p>
            <p className="mt-2 max-w-xs text-muted">
              Service pentru televizoare LCD / LED / Smart TV, telecomenzi și chei auto. Experiență de 30 de ani.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Locație</p>
            <p className="mt-2">Str. General Eremia Grigorescu 40, Brăila</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Program</p>
            <p className="mt-2">Luni – Vineri: 8:00 – 17:00</p>
            <p className="text-muted">Sâmbătă – Duminică: închis</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <nav aria-label="Documente legale" className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
              {LEGAL_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="text-muted transition-colors hover:text-accent">
                  {l.label}
                </Link>
              ))}
              <CookieSettingsButton className="text-muted transition-colors hover:text-accent" />
            </nav>
            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} Reparații TV Brăila. Toate drepturile rezervate.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://anpc.ro/ce-este-sal/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group flex h-[50px] w-[250px] items-center gap-3 rounded-md border border-line bg-white/5 px-3 transition-colors hover:border-accent"
            >
              <span className="font-display text-xl font-bold tracking-tight text-accent">ANPC</span>
              <span className="text-[10px] leading-tight text-muted group-hover:text-current">
                Soluționarea Alternativă
                <br />a Litigiilor (SAL)
              </span>
            </a>
            <a
              href="https://ec.europa.eu/consumers/odr"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group flex h-[50px] w-[250px] items-center gap-3 rounded-md border border-line bg-white/5 px-3 transition-colors hover:border-accent"
            >
              <span className="font-display text-xl font-bold tracking-tight text-accent">SOL</span>
              <span className="text-[10px] leading-tight text-muted group-hover:text-current">
                Soluționarea Online
                <br />a Litigiilor
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
