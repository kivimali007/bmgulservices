import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./LetGulvafslibning.module.scss";

export const metadata: Metadata = {
  title: "Let gulvafslibning | Skånsom fornyelse af trægulve – BM Gulvservice",
  description:
    "Få en skånsom let gulvafslibning hos BM Gulvservice. Vi opfrisker slidte trægulve og giver overfladen nyt liv med den rette behandling.",
};

const signs = [
  ["01", "Mat overflade", "Gulvet har mistet sin oprindelige glans og fremstår trist eller livløst."],
  ["02", "Mindre ridser", "Overfladiske ridser og almindelige brugsspor har gjort gulvet mindre ensartet."],
  ["03", "Slidt behandling", "Den eksisterende overfladebehandling trænger til en opfriskning."],
  ["04", "Uensartet udseende", "Gulvet har mistet sit ensartede udtryk, men er ellers i god stand."],
  ["05", "Bevar det eksisterende gulv", "Du ønsker at forbedre gulvet uden en omfattende renovering."],
  ["06", "Ny overfladebeskyttelse", "Gulvet har brug for en behandling, der igen beskytter træet."],
];

const process = [
  ["01", "Gennemgang af gulvets tilstand", "Vi undersøger gulvets overflade og eksisterende behandling. Vi vurderer blandt andet, om gulvet er lakeret, olieret eller behandlet på anden måde. Metoden vælges, så den passer til gulvet."],
  ["02", "Klargøring af gulvet", "Gulvet rengøres og klargøres. Løse partikler og snavs fjernes, så overfladen er klar til den videre behandling."],
  ["03", "Skånsom slibning af overfladen", "Med passende slibeudstyr bearbejdes overfladen for at reducere mindre ujævnheder og overfladiske brugsspor. Slibningen tilpasses gulvets tilstand."],
  ["04", "Rengøring efter slibning", "Slibestøv og rester fjernes grundigt, så gulvet er rent inden den nye overfladebehandling."],
  ["05", "Ny overfladebehandling", "Afhængigt af gulvets eksisterende behandling og det ønskede resultat anvendes en egnet lak, olie eller anden vedligeholdelsesbehandling."],
];

const treatments = [
  {
    number: "01",
    title: "Lak",
    subtitle: "Praktisk beskyttelse til hverdagen",
    description: "Lak danner en beskyttende overflade, som hjælper med at modstå almindelig slitage. En lakeret overflade er nem at rengøre og kræver generelt begrænset vedligeholdelse.",
    benefits: ["Beskyttelse mod almindelig slitage", "Nem rengøring", "Begrænset løbende vedligeholdelse"],
  },
  {
    number: "02",
    title: "Olie",
    subtitle: "Naturligt udtryk og fremhævet træstruktur",
    description: "Olie trænger ned i træets overflade og fremhæver dets naturlige struktur og farvenuancer. Det giver et varmt udtryk, men kræver løbende vedligeholdelse.",
    benefits: ["Fremhæver træets struktur", "Naturligt og varmt udtryk", "Kan vedligeholdes løbende"],
  },
  {
    number: "03",
    title: "Vedligeholdelse af eksisterende overflade",
    subtitle: "Opfriskning uden unødvendig materialefjernelse",
    description: "I nogle tilfælde er det ikke nødvendigt at fjerne hele den eksisterende behandling. Hvis gulvet er egnet, kan en lettere overfladebehandling eller genopfriskning være tilstrækkelig.",
    benefits: ["Bevarer mest muligt af den eksisterende behandling", "Kan være mindre omfattende", "Kræver vurdering af kompatibilitet"],
  },
];

const floorTypes = [
  ["Lakerede gulve", "Kan i nogle tilfælde få en let mellemslibning og ny overfladebehandling, hvis den eksisterende lak er intakt og egnet til formålet."],
  ["Olierede gulve", "Kan ofte opfriskes med en passende slibning og ny oliebehandling, afhængigt af hvor slidt overfladen er."],
  ["Parketgulve", "Muligheden afhænger af trælagets tykkelse og gulvets konstruktion. Der skal tages særligt hensyn til tynde slidlag."],
  ["Plankegulve", "Kan ofte behandles skånsomt, hvis overfladen og træets tykkelse tillader det."],
];

const pricing = [
  ["01", "Gulvareal", "Antallet af kvadratmeter har betydning for arbejdets omfang og den samlede pris."],
  ["02", "Eksisterende overfladebehandling", "Det har betydning, om gulvet er lakeret, olieret eller behandlet på en anden måde."],
  ["03", "Omfang af slibning", "Gulvets aktuelle tilstand afgør, hvor omfattende den nødvendige slibning er."],
  ["04", "Efterbehandling", "Valget af lak, olie eller anden vedligeholdelsesbehandling påvirker prisen."],
  ["05", "Ekstraarbejde", "Eventuelle reparationer og andre nødvendige opgaver kan påvirke det endelige tilbud."],
];

const advantages = [
  ["Mere skånsom behandling", "Der fjernes normalt mindre materiale end ved en traditionel gulvafslibning."],
  ["Fornyet udseende", "Gulvet kan få en mere ensartet og velplejet overflade."],
  ["Bevarelse af træet", "Du undgår unødvendig materialefjernelse, når gulvets tilstand tillader en lettere behandling."],
  ["Mulighed for ny beskyttelse", "Overfladen kan efterbehandles, så den igen får en passende beskyttelse."],
  ["Alternativ til omfattende renovering", "Hvis gulvet er i god stand, kan en lettere behandling være tilstrækkelig."],
];

const faqs = [
  ["Hvad betyder let gulvafslibning?", "Let gulvafslibning er en mere skånsom bearbejdning af gulvets overflade, hvor formålet er at opfriske gulvet og forberede det til en ny eller fornyet overfladebehandling. Der fjernes normalt mindre materiale end ved en komplet gulvafslibning."],
  ["Fjerner let gulvafslibning ridser?", "Mindre overfladiske ridser kan i mange tilfælde reduceres eller fjernes. Dybe ridser og skader, der går ned i selve træet, kræver ofte en mere omfattende afslibning."],
  ["Kan man slibe et gulv uden at fjerne al lakken?", "Ja, i nogle tilfælde kan en eksisterende lakoverflade mellemslibes og få en ny behandling. Det kræver dog, at den gamle lak sidder ordentligt fast, og at den nye behandling er kompatibel med den eksisterende overflade."],
  ["Er let gulvafslibning billigere end almindelig gulvafslibning?", "Det kan den være, fordi arbejdet i nogle tilfælde er mindre omfattende. Den endelige pris afhænger dog af gulvets tilstand, arealet og den valgte behandling."],
  ["Hvor ofte bør man få udført let gulvafslibning?", "Der findes ikke et fast interval. Behovet afhænger af gulvets kvalitet, den daglige belastning og den løbende vedligeholdelse. Det vigtigste er at reagere på slitage, inden den udvikler sig til større skader."],
  ["Er let gulvafslibning egnet til alle parketgulve?", "Nej. Især lamelparket med et tyndt slidlag kræver en grundig vurdering. I nogle tilfælde kan en overfladebehandling uden egentlig afslibning være et bedre valg."],
  ["Skal gulvet behandles efter let slibning?", "Det afhænger af den valgte metode. Hvis slibningen fjerner eller påvirker den eksisterende beskyttelse, skal gulvet normalt have en passende ny overfladebehandling."],
  ["Kan let gulvafslibning ændre gulvets farve?", "Selve slibningen kan fjerne overfladisk misfarvning og gøre træet lysere, hvis den eksisterende overfladebehandling fjernes. Den endelige farve afhænger dog af træsorten og den efterfølgende behandling."],
];

export default function LetGulvafslibningPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/service-gulvafslibning.jpg"
            alt="Let gulvafslibning af trægulv"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>BM GULVSERVICE · SKÅNSOM GULVBEHANDLING</span>
          <h1>Let gulvafslibning – <span>skånsom fornyelse af dit trægulv</span></h1>
          <p>
            Opfrisk dit trægulv med en skånsom behandling. Vi hjælper dig
            med at forbedre overfladen og bevare mest muligt af det
            eksisterende træ.
          </p>
          <div className={styles.heroActions}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Få et uforpligtende tilbud <span>↗</span>
            </Link>
            <a href="#fordele" className={styles.secondaryButton}>Læs mere</a>
          </div>
          <div className={styles.heroTrust}>
            <span>✓ Skånsom behandling</span>
            <span>✓ Professionelt håndværk</span>
            <span>✓ Tilpasset dit gulv</span>
          </div>
        </div>
      </section>

      <section className={styles.intro}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>LET GULVAFSLIBNING</span>
          <span className={styles.introLine} />
          <span className={styles.introSmall}>SKÅNSOM FORNYELSE</span>
        </div>
        <div className={styles.introContent}>
          <h2>Giv gulvet nyt liv <span>uden unødvendig slibning</span></h2>
          <p>
            Er dit trægulv blevet mat, trist eller præget af mindre ridser
            og almindelige brugsspor? Så kan en let gulvafslibning være
            den ideelle løsning.
          </p>
          <p>
            Med tiden bliver selv velholdte trægulve påvirket af daglig
            brug. Møbler, fodtøj, støv og almindelig slitage kan gradvist
            gøre overfladen mindre ensartet og få gulvet til at miste sin
            oprindelige glød. Det betyder dog ikke nødvendigvis, at der
            er behov for en omfattende gulvafslibning.
          </p>
          <p>
            <strong>
              Let gulvafslibning er en mere skånsom behandling, der har
              til formål at opfriske gulvets overflade og forbedre dets
              udseende uden at fjerne mere af træet end nødvendigt.
            </strong>
          </p>
          <p>
            Afhængigt af gulvets konstruktion og den eksisterende
            overfladebehandling kan en let slibning være med til at
            reducere mindre overfladespor, fjerne mathed og skabe et
            bedre grundlag for en ny behandling.
          </p>
          <p>
            Det er en oplagt løsning, hvis dit gulv stadig er i god stand,
            men trænger til en visuel opfriskning.
          </p>
          <Link href="/kontakt" className={styles.textLink}>
            Kontakt os om dit gulv <span>↗</span>
          </Link>
        </div>
      </section>

      <section className={styles.benefits} id="fordele">
        <div className={styles.benefitsVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Detalje af velholdt trægulv"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div className={styles.visualBadge}>
            <strong>BM</strong>
            <span>Professionel gulvservice</span>
          </div>
        </div>
        <div className={styles.benefitsContent}>
          <span className={styles.eyebrow}>FORDELENE</span>
          <h2>Hvorfor vælge <span>let gulvafslibning?</span></h2>
          <p className={styles.benefitsIntro}>
            Når gulvet kun har mindre overfladeskader, kan en lettere
            behandling være et fornuftigt alternativ til en mere
            omfattende renovering.
          </p>
          <div className={styles.benefitList}>
            {advantages.map(([title, description], index) => (
              <article className={styles.benefitItem} key={title}>
                <span className={styles.benefitNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
          <p className={styles.smallNote}>
            En let slibning kan ikke erstatte en komplet afslibning, hvis
            træet har dybe ridser, kraftige misfarvninger eller omfattende
            skader.
          </p>
        </div>
      </section>

      <section className={styles.signs}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>HVORNÅR ER DET DEN RIGTIGE LØSNING?</span>
          <h2>Hvornår er let gulvafslibning <span>det rette valg?</span></h2>
          <p>
            Det er ikke altid nødvendigt at foretage en komplet
            gulvafslibning for at forbedre et trægulvs udseende.
          </p>
        </div>
        <div className={styles.signsGrid}>
          {signs.map(([number, title, description]) => (
            <article className={styles.signCard} key={number}>
              <span className={styles.signNumber}>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className={styles.sectionNote}>
          Det er vigtigt at skelne mellem almindelig slitage og egentlige
          skader i træet. Hvis ridserne er dybe, eller misfarvningerne går
          ned i selve træet, kan en let slibning være utilstrækkelig.
          Derfor bør gulvets tilstand altid vurderes, inden metoden vælges.
        </p>
      </section>

      <section className={styles.difference}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>FORSTÅ FORSKELLEN</span>
          <h2>Let eller almindelig <span>gulvafslibning?</span></h2>
          <p>
            Den væsentligste forskel ligger i behandlingens omfang og
            mængden af materiale, der fjernes fra gulvets overflade.
          </p>
        </div>
        <div className={styles.differenceGrid}>
          <article className={styles.differenceCard}>
            <span className={styles.eyebrow}>SKÅNSOM OPFRISKNING</span>
            <h3>Let gulvafslibning</h3>
            <p>
              Ved let gulvafslibning arbejdes der mere skånsomt med
              overfladen. Formålet er primært at opfriske gulvet, skabe
              bedre vedhæftning for en ny behandling og forbedre det
              eksisterende udseende.
            </p>
            <strong>Typisk relevant når:</strong>
            <ul>
              <li>Gulvet allerede er i relativt god stand.</li>
              <li>Der er mindre overfladiske brugsspor.</li>
              <li>Overfladen er blevet mat.</li>
              <li>Du ønsker en opfriskning frem for renovering.</li>
            </ul>
          </article>
          <article className={styles.differenceCard}>
            <span className={styles.eyebrow}>MERE OMFATTENDE BEHANDLING</span>
            <h3>Almindelig gulvafslibning</h3>
            <p>
              Ved en almindelig gulvafslibning fjernes det eksisterende
              overfladelag, og gulvet bearbejdes typisk i flere slibetrin.
              Metoden anvendes blandt andet til ældre lak, tydeligere
              ridser og mere omfattende overfladeskader.
            </p>
            <strong>Typisk relevant når:</strong>
            <ul>
              <li>Gulvet har tydeligere slitage.</li>
              <li>Der er større overfladeskader.</li>
              <li>Den gamle behandling skal fjernes.</li>
              <li>Overfladen kræver en mere omfattende renovering.</li>
            </ul>
          </article>
        </div>
        <p className={styles.sectionNote}>
          Let gulvafslibning er typisk det rette valg, når gulvet allerede
          er i relativt god stand, mens almindelig gulvafslibning er mere
          relevant ved tydeligere slitage og større overfladeskader.
          Valget afhænger altid af gulvets type, tidligere behandlinger
          og aktuelle tilstand.
        </p>
      </section>

      <section className={styles.process}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>VORES ARBEJDSPROCES</span>
          <h2>Sådan foregår <span>let gulvafslibning</span></h2>
          <p>
            En lettere behandling kræver stadig præcision og det rigtige
            udstyr. Målet er at bevare mest muligt af det eksisterende
            træ og samtidig opnå en ensartet overflade.
          </p>
        </div>
        <div className={styles.processGrid}>
          {process.map(([number, title, description]) => (
            <article className={styles.processCard} key={number}>
              <span className={styles.processNumber}>{number}</span>
              <div className={styles.processLine} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.treatments}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>EFTERBEHANDLING</span>
          <h2>Hvilken behandling passer <span>til dit gulv?</span></h2>
          <p>
            Efter en let gulvafslibning er det vigtigt at vælge en
            efterbehandling, der passer til gulvets eksisterende
            overflade og giver den ønskede beskyttelse.
          </p>
        </div>
        <div className={styles.treatmentGrid}>
          {treatments.map((treatment) => (
            <article className={styles.treatmentCard} key={treatment.number}>
              <span className={styles.treatmentNumber}>{treatment.number}</span>
              <h3>{treatment.title}</h3>
              <h4>{treatment.subtitle}</h4>
              <p>{treatment.description}</p>
              <ul>
                {treatment.benefits.map((benefit) => (
                  <li key={benefit}><span>✓</span>{benefit}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={styles.comparison}>
          <h3>Valg af overfladebehandling</h3>
          <p>
            Den rette løsning afhænger af gulvets nuværende behandling,
            træsorten og det ønskede resultat.
          </p>
          <div className={styles.tableWrap}>
            <table>
              <thead><tr><th>Behandling</th><th>Primært formål</th><th>Vedligeholdelse</th></tr></thead>
              <tbody>
                <tr><td>Lak</td><td>Beskyttende overflade</td><td>Generelt begrænset</td></tr>
                <tr><td>Olie</td><td>Naturligt udtryk og træstruktur</td><td>Løbende pleje</td></tr>
                <tr><td>Eksisterende overflade</td><td>Opfriskning og vedligeholdelse</td><td>Afhænger af behandling</td></tr>
              </tbody>
            </table>
          </div>
          <p className={styles.comparisonNote}>
            En ny behandling skal være kompatibel med den eksisterende
            overflade. Derfor skal gulvet vurderes inden arbejdet.
          </p>
        </div>
      </section>

      <section className={styles.floorTypes}>
        <div className={styles.floorTypesContent}>
          <span className={styles.eyebrow}>FORSKELLIGE TRÆGULVE</span>
          <h2>Kan alle trægulve få <span>en let afslibning?</span></h2>
          <p>
            Nej, ikke alle gulve egner sig til samme type behandling.
            Gulvets konstruktion, træsort og eksisterende
            overfladebehandling har stor betydning for, hvilken metode
            der kan anvendes.
          </p>
          <div className={styles.floorTypeList}>
            {floorTypes.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </div>
        <div className={styles.floorTypesImage}>
          <Image
            src="/images/service-gulvafslibning.jpg"
            alt="Trægulv med velholdt overflade"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className={styles.pricing}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>PRIS PÅ LET GULVAFSLIBNING</span>
          <h2>Hvad koster <span>let gulvafslibning?</span></h2>
          <p>
            Prisen afhænger af gulvarealet, gulvets tilstand og den
            behandling, der skal udføres efter slibningen.
          </p>
        </div>
        <div className={styles.pricingGrid}>
          {pricing.map(([number, title, description]) => (
            <article className={styles.priceCard} key={number}>
              <span className={styles.packageNumber}>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className={styles.offerInfo}>
          <h3>Få vurderet dit gulv inden arbejdet</h3>
          <p>
            Det er vigtigt at få vurderet gulvet, inden der gives et
            endeligt tilbud. På den måde kan behandlingen tilpasses de
            faktiske behov, og du undgår at betale for mere omfattende
            arbejde end nødvendigt.
          </p>
          <Link href="/kontakt" className={styles.textLink}>
            Kontakt os for et uforpligtende tilbud <span>↗</span>
          </Link>
        </div>
      </section>

      <section className={styles.practical}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>TID OG PLANLÆGNING</span>
          <h2>Hvor lang tid tager <span>en let gulvafslibning?</span></h2>
          <p>
            En let gulvafslibning er normalt mindre omfattende end en
            komplet gulvafslibning. Det betyder dog ikke, at alle opgaver
            kan gennemføres på samme tid.
          </p>
        </div>
        <div className={styles.practicalGrid}>
          <article>
            <span className={styles.practicalNumber}>01</span>
            <h3>Gulvareal og tilstand</h3>
            <p>
              Tidsforbruget afhænger af gulvarealet, overfladens tilstand
              og hvor omfattende behandlingen skal være.
            </p>
          </article>
          <article>
            <span className={styles.practicalNumber}>02</span>
            <h3>Adgangsforhold</h3>
            <p>
              Adgang til rummene og forberedelsen af gulvet har også
              betydning for den samlede tidsplan.
            </p>
          </article>
          <article>
            <span className={styles.practicalNumber}>03</span>
            <h3>Tørre- og hærdetid</h3>
            <p>
              Der skal tages højde for tørre- og hærdetiden på de
              produkter, der anvendes. Afklar derfor altid, hvornår
              gulvet igen kan tages i normal brug.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.maintenance}>
        <div className={styles.maintenanceContent}>
          <span className={styles.eyebrow}>PLEJE OG VEDLIGEHOLDELSE</span>
          <h2>Sådan vedligeholder du gulvet <span>efter en let afslibning</span></h2>
          <p>
            Den rette vedligeholdelse er afgørende for at bevare resultatet
            så længe som muligt. Brug altid rengøringsprodukter, der er
            udviklet til den konkrete overfladebehandling.
          </p>
          <div className={styles.maintenanceList}>
            <article>
              <h3>Daglig pleje</h3>
              <ul>
                <li>Støvsug gulvet regelmæssigt.</li>
                <li>Fjern sand og småsten, der kan ridse overfladen.</li>
                <li>Anvend filtpuder under møbler.</li>
              </ul>
            </article>
            <article>
              <h3>Rengøring</h3>
              <ul>
                <li>Brug en egnet gulvsæbe eller et passende rengøringsmiddel.</li>
                <li>Undgå store mængder vand ved gulvvask.</li>
                <li>Brug produkter, der passer til overfladebehandlingen.</li>
              </ul>
            </article>
            <article>
              <h3>Løbende vedligeholdelse</h3>
              <ul>
                <li>Følg anbefalingerne for pleje af lak eller olie.</li>
                <li>Reager på slitage, inden den udvikler sig.</li>
                <li>Følg produktets anvisninger.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2>Ofte stillede spørgsmål om <span>let gulvafslibning</span></h2>
          <p>Her finder du svar på de mest almindelige spørgsmål om let gulvafslibning.</p>
        </div>
        <div className={styles.faqList}>
          {faqs.map(([question, answer], index) => (
            <details className={styles.faqItem} key={question}>
              <summary>
                <span className={styles.faqNumber}>{String(index + 1).padStart(2, "0")}</span>
                <span>{question}</span>
                <span className={styles.faqIcon}>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>BM GULVSERVICE</span>
          <h2>Giv dit gulv en ny start med <span>let gulvafslibning</span></h2>
          <p>
            Et trægulv behøver ikke være kraftigt beskadiget for at
            fortjene en professionel behandling. Nogle gange er det en
            lettere opfriskning, der skal til for at få gulvet til at
            fremstå flottere og mere velholdt.
          </p>
          <p>
            Er du i tvivl om, hvorvidt dit gulv har brug for let
            gulvafslibning eller en mere omfattende renovering? Vi hjælper
            dig med at finde den rigtige løsning.
          </p>
        </div>
        <div className={styles.ctaActions}>
          <Link href="/kontakt" className={styles.ctaButton}>
            Få et uforpligtende tilbud <span>↗</span>
          </Link>
          <a href="tel:+4552659452" className={styles.phoneLink}>
            Ring til os: +45 52 65 94 52
          </a>
        </div>
      </section>
    </main>
  );
}