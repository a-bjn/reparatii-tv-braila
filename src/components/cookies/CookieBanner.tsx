"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { CONSENT_KEY, OPEN_CONSENT_EVENT } from "./consent";

/**
 * Banner informativ: site-ul folosește doar stocare strict necesară,
 * deci nu există categorii opționale de acceptat sau refuzat.
 */
export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const acknowledge = () => {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ necessary: true, date: new Date().toISOString() }),
      );
    } catch {
      /* stocarea poate fi blocată; închidem bannerul oricum */
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Informare cookies"
      className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-xl rounded-2xl border border-line bg-surface/95 p-5 shadow-2xl backdrop-blur-md md:bottom-6 md:p-6"
    >
      <div className="flex gap-4">
        <Cookie className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden />
        <div>
          <p className="font-display text-base font-bold">Folosim doar ce e strict necesar</p>
          <p className="mt-1.5 text-sm text-muted">
            Site-ul nu folosește cookie-uri de marketing sau analiză. Reținem doar această alegere în browser, ca să
            nu vă mai afișăm mesajul.{" "}
            <Link href="/politica-cookies" className="text-fg underline underline-offset-2 hover:text-accent">
              Politica de cookies
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={acknowledge}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-black transition-shadow hover:shadow-[0_0_30px_-4px_rgba(255,225,77,0.7)]"
            >
              Am înțeles
            </button>
            <Link
              href="/politica-de-confidentialitate"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Confidențialitate
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
