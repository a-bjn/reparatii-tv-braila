/**
 * Datele operatorului folosite în paginile legale.
 * TODO: completează denumirea firmei, CUI și nr. Registrul Comerțului.
 */
export const COMPANY = {
  brand: "Reparații TV Brăila",
  legalName: "[Denumire firmă]",
  cui: "[CUI]",
  regCom: "[Nr. Registrul Comerțului]",
  address: "Str. General Eremia Grigorescu 40, Brăila, România",
  phone: "0729 026 656",
  phoneHref: "tel:+40729026656",
  email: "[adresa de e-mail]",
  website: "www.reparatiitvbraila.com",
} as const;

export const LEGAL_UPDATED = "9 decembrie 2026";

export const LEGAL_LINKS = [
  { href: "/termeni-si-conditii", label: "Termeni și condiții" },
  { href: "/politica-de-confidentialitate", label: "Politica de confidențialitate" },
  { href: "/politica-cookies", label: "Politica de cookies" },
] as const;
