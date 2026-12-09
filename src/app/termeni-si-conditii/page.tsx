import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Termeni și condiții | Reparații TV Brăila",
  description: "Termenii și condițiile de utilizare a site-ului și a serviciilor de reparații TV oferite de Reparații TV Brăila.",
  robots: { index: false, follow: true },
};

export default function TermeniPage() {
  return (
    <LegalPage title="Termeni și condiții" current="/termeni-si-conditii">
      <h2>1. Informații despre operator</h2>
      <p>
        Site-ul {COMPANY.website} este administrat de {COMPANY.legalName}, cu sediul în {COMPANY.address},
        CUI {COMPANY.cui}, înregistrată la Registrul Comerțului sub nr. {COMPANY.regCom}, denumită în continuare
        „{COMPANY.brand}” sau „service-ul”.
      </p>
      <p>
        Contact: telefon <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>, e-mail {COMPANY.email}.
      </p>

      <h2>2. Acceptarea termenilor</h2>
      <p>
        Prin accesarea și utilizarea acestui site acceptați termenii și condițiile de mai jos. Dacă nu sunteți de
        acord cu acești termeni, vă rugăm să nu utilizați site-ul. Ne rezervăm dreptul de a modifica oricând acest
        document; versiunea în vigoare este cea publicată pe această pagină.
      </p>

      <h2>3. Scopul site-ului</h2>
      <p>
        Site-ul are caracter informativ și prezintă serviciile oferite de service: reparații pentru televizoare
        LCD / LED / Smart TV, vânzare de telecomenzi și servicii pentru chei auto. Prin intermediul site-ului nu se
        încheie contracte și nu se efectuează plăți online.
      </p>

      <h2>4. Serviciile de reparații</h2>
      <ul>
        <li>
          Aparatele se predau la sediul service-ului, în programul de lucru (Luni – Vineri, 8:00 – 17:00). La
          predare se emite un document de primire în service.
        </li>
        <li>
          Diagnosticarea se face după constatarea defectului la sediul service-ului. Prețul final al reparației și
          termenul estimativ se comunică clientului înainte de efectuarea lucrării, iar reparația începe doar cu
          acordul acestuia.
        </li>
        <li>
          Informațiile de preț sau de durată comunicate telefonic au caracter orientativ, întrucât defectul exact
          poate fi stabilit doar după verificarea aparatului.
        </li>
        <li>
          Plata se face la ridicarea aparatului, numerar sau cu cardul, pe baza documentelor fiscale emise conform
          legii.
        </li>
        <li>
          Clientul este rugat să ridice aparatul în cel mult 30 de zile de la anunțarea finalizării reparației sau a
          refuzului acesteia.
        </li>
      </ul>

      <h2>5. Garanție</h2>
      <p>
        Lucrările de reparație beneficiază de garanție de 1 an pentru piesele înlocuite și manopera aferentă, în
        condițiile menționate în certificatul de garanție emis la predarea aparatului. Garanția nu acoperă defectele
        apărute ulterior din cauze externe: lovituri, umiditate, variații de tensiune, intervenții ale unor terți
        sau utilizare necorespunzătoare.
      </p>
      <p>
        Drepturile consumatorilor prevăzute de legislația în vigoare (inclusiv OUG nr. 140/2021 și Legea nr.
        449/2003, după caz) nu sunt afectate de prezentele condiții.
      </p>

      <h2>6. Proprietate intelectuală</h2>
      <p>
        Conținutul site-ului (texte, grafică, elemente de design) aparține {COMPANY.brand} sau este folosit cu
        acordul titularilor de drepturi. Mărcile comerciale ale producătorilor de televizoare afișate pe site
        (Samsung, LG, Sony, Philips etc.) aparțin proprietarilor lor și sunt folosite exclusiv pentru a indica
        aparatele pe care le reparăm; service-ul nu este afiliat acestor producători decât dacă se menționează
        expres.
      </p>

      <h2>7. Limitarea răspunderii</h2>
      <p>
        Depunem toate eforturile ca informațiile de pe site să fie corecte și actualizate, însă nu garantăm lipsa
        oricăror erori. Service-ul nu răspunde pentru eventualele întreruperi ale site-ului sau pentru conținutul
        site-urilor externe către care există linkuri.
      </p>

      <h2>8. Date personale și cookies</h2>
      <p>
        Modul în care prelucrăm datele personale este descris în{" "}
        <Link href="/politica-de-confidentialitate">Politica de confidențialitate</Link>, iar utilizarea
        cookie-urilor în <Link href="/politica-cookies">Politica de cookies</Link>.
      </p>

      <h2>9. Soluționarea litigiilor</h2>
      <p>
        Eventualele neînțelegeri se rezolvă pe cale amiabilă. Dacă acest lucru nu este posibil, consumatorii se pot
        adresa Autorității Naționale pentru Protecția Consumatorilor (
        <a href="https://anpc.ro" target="_blank" rel="noopener noreferrer">anpc.ro</a>) sau pot apela la procedura
        de Soluționare Alternativă a Litigiilor (
        <a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener noreferrer">SAL</a>). În lipsa unei
        soluții, litigiile vor fi soluționate de instanțele competente din România.
      </p>

      <h2>10. Legea aplicabilă</h2>
      <p>Prezentul document este guvernat de legislația din România.</p>
    </LegalPage>
  );
}
