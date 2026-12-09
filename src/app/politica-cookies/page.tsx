import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import CookieSettingsButton from "@/components/cookies/CookieSettingsButton";
import { COMPANY } from "@/lib/legal";
import { CONSENT_KEY } from "@/components/cookies/consent";

export const metadata: Metadata = {
  title: "Politica de cookies | Reparații TV Brăila",
  description: "Ce cookie-uri și tehnologii similare folosește site-ul Reparații TV Brăila și cum vă puteți gestiona preferințele.",
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Politica de cookies" current="/politica-cookies">
      <h2>1. Ce sunt cookie-urile</h2>
      <p>
        Cookie-urile sunt fișiere text de mici dimensiuni pe care un site le salvează în browserul dumneavoastră.
        Tehnologii similare, precum stocarea locală a browserului (localStorage), funcționează asemănător. Ele
        permit site-ului să rețină anumite informații între vizite.
      </p>

      <h2>2. Ce folosim pe acest site</h2>
      <p>
        Site-ul {COMPANY.website} <strong>nu folosește cookie-uri de marketing, publicitate sau analiză</strong>
        {" "}și nu include instrumente de urmărire de la terți. Fonturile sunt găzduite pe același server cu
        site-ul, deci nu sunt încărcate de la servicii externe.
      </p>
      <p>Folosim o singură înregistrare strict necesară:</p>
      <div className="legal-table">
        <table>
          <thead>
            <tr>
              <th>Nume</th>
              <th>Tip</th>
              <th>Scop</th>
              <th>Durată</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>{CONSENT_KEY}</code>
              </td>
              <td>Stocare locală (necesar)</td>
              <td>Reține alegerea făcută în bannerul de cookies, ca să nu fie afișat la fiecare vizită.</td>
              <td>Până o ștergeți din browser</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Înregistrările strict necesare nu au nevoie de consimțământ, conform art. 4 alin. (5) din Legea nr.
        506/2004. Dacă în viitor vom adăuga cookie-uri de analiză sau marketing, acestea vor fi activate doar cu
        acordul dumneavoastră, iar această pagină va fi actualizată.
      </p>

      <h2>3. Linkuri externe</h2>
      <p>
        Linkurile către Google Maps, ANPC sau alte site-uri deschid servicii externe, care pot folosi propriile
        cookie-uri conform politicilor lor. Acestea nu sunt plasate de site-ul nostru.
      </p>

      <h2>4. Cum vă gestionați preferințele</h2>
      <p>Puteți redeschide oricând bannerul de cookies pentru a vă schimba alegerea:</p>
      <p>
        <CookieSettingsButton className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent" />
      </p>
      <p>
        De asemenea, puteți șterge sau bloca cookie-urile și datele site-ului din setările browserului (Chrome,
        Firefox, Safari, Edge). Blocarea lor nu afectează funcționarea acestui site.
      </p>

      <h2>5. Mai multe informații</h2>
      <p>
        Pentru detalii despre prelucrarea datelor personale, consultați{" "}
        <Link href="/politica-de-confidentialitate">Politica de confidențialitate</Link>. Pentru întrebări ne puteți
        contacta la <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.
      </p>
    </LegalPage>
  );
}
