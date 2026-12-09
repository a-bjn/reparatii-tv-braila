import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Politica de confidențialitate | Reparații TV Brăila",
  description: "Cum colectează, folosește și protejează Reparații TV Brăila datele cu caracter personal, conform GDPR.",
  robots: { index: false, follow: true },
};

export default function ConfidentialitatePage() {
  return (
    <LegalPage title="Politica de confidențialitate" current="/politica-de-confidentialitate">
      <p>
        Această politică explică modul în care {COMPANY.brand} prelucrează datele cu caracter personal, în
        conformitate cu Regulamentul (UE) 2016/679 („GDPR”) și cu legislația națională aplicabilă.
      </p>

      <h2>1. Operatorul de date</h2>
      <p>
        Operatorul datelor este {COMPANY.legalName}, CUI {COMPANY.cui}, cu sediul în {COMPANY.address}. Ne puteți
        contacta la telefon <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> sau la e-mail {COMPANY.email}.
      </p>

      <h2>2. Ce date colectăm</h2>
      <p>
        Site-ul nu conține formulare de contact, conturi de utilizator sau plăți online, deci nu colectează direct
        date personale prin intermediul paginilor sale. Prelucrăm date doar în următoarele situații:
      </p>
      <ul>
        <li>
          <strong>Când ne contactați telefonic</strong>: numărul de telefon și informațiile pe care ni le comunicați
          despre aparat și defect.
        </li>
        <li>
          <strong>Când predați un aparat în service</strong>: nume, prenume, număr de telefon, datele aparatului și
          ale reparației, necesare pentru documentul de primire, facturare și garanție.
        </li>
        <li>
          <strong>Date tehnice la vizitarea site-ului</strong>: furnizorul de găzduire poate înregistra automat, în
          jurnalele serverului, adresa IP, tipul browserului și paginile accesate, în scop de securitate și
          funcționare.
        </li>
      </ul>

      <h2>3. Scopurile și temeiul legal</h2>
      <ul>
        <li>
          Executarea contractului de reparație și comunicarea cu dumneavoastră privind aparatul (art. 6 alin. (1)
          lit. b GDPR).
        </li>
        <li>
          Îndeplinirea obligațiilor legale de natură fiscală și contabilă, precum și gestionarea garanției (art. 6
          alin. (1) lit. c GDPR).
        </li>
        <li>
          Asigurarea securității și bunei funcționări a site-ului (interes legitim, art. 6 alin. (1) lit. f GDPR).
        </li>
      </ul>
      <p>Nu folosim datele dumneavoastră pentru marketing și nu le vindem către terți.</p>

      <h2>4. Cât timp păstrăm datele</h2>
      <ul>
        <li>Datele din documentele fiscale: pe durata prevăzută de legislația contabilă (în prezent 5 ani).</li>
        <li>Datele legate de reparație: pe durata garanției și cel mult 3 ani după expirarea acesteia.</li>
        <li>Jurnalele tehnice ale serverului: pe perioada stabilită de furnizorul de găzduire, de regulă câteva săptămâni.</li>
      </ul>

      <h2>5. Cui transmitem datele</h2>
      <p>
        Datele pot fi transmise, strict în măsura necesară, către: furnizorul de găzduire a site-ului, contabilul
        sau firma de contabilitate, autoritățile publice, atunci când legea o cere. Nu transferăm datele în afara
        Spațiului Economic European, cu excepția cazurilor în care furnizorul de găzduire asigură garanții adecvate
        conform GDPR.
      </p>

      <h2>6. Linkuri externe</h2>
      <p>
        Site-ul conține linkuri către servicii externe (de exemplu Google Maps pentru indicații de orientare). Când
        accesați aceste linkuri, se aplică politicile de confidențialitate ale furnizorilor respectivi.
      </p>

      <h2>7. Drepturile dumneavoastră</h2>
      <p>Conform GDPR, aveți următoarele drepturi:</p>
      <ul>
        <li>dreptul de acces la datele prelucrate;</li>
        <li>dreptul la rectificarea datelor inexacte;</li>
        <li>dreptul la ștergerea datelor („dreptul de a fi uitat”), în limitele legii;</li>
        <li>dreptul la restricționarea prelucrării;</li>
        <li>dreptul la portabilitatea datelor;</li>
        <li>dreptul de opoziție față de prelucrarea bazată pe interes legitim.</li>
      </ul>
      <p>
        Pentru exercitarea acestor drepturi ne puteți contacta folosind datele de la punctul 1. Vom răspunde în cel
        mult 30 de zile. Aveți, de asemenea, dreptul de a depune o plângere la Autoritatea Națională de
        Supraveghere a Prelucrării Datelor cu Caracter Personal (
        <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">
          www.dataprotection.ro
        </a>
        ).
      </p>

      <h2>8. Securitatea datelor</h2>
      <p>
        Luăm măsuri tehnice și organizatorice rezonabile pentru a proteja datele împotriva accesului neautorizat,
        pierderii sau modificării. Site-ul este servit prin conexiune securizată (HTTPS).
      </p>

      <h2>9. Cookies</h2>
      <p>
        Informații despre cookie-uri și tehnologii similare găsiți în{" "}
        <Link href="/politica-cookies">Politica de cookies</Link>.
      </p>

      <h2>10. Modificări</h2>
      <p>
        Putem actualiza periodic această politică. Data ultimei actualizări este afișată la începutul paginii.
      </p>
    </LegalPage>
  );
}
