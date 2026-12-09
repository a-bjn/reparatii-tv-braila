"use client";

import { OPEN_CONSENT_EVENT } from "./consent";

export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      Setări cookies
    </button>
  );
}
