
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  Layers3,
  Hammer,
  Sparkles,
  Clock,
  Phone,
} from "lucide-react";
import styles from "./AfslibningAfhoevling.module.scss";

export const metadata: Metadata = {
  title:
    "Gulvafhøvling | Renovering af slidte trægulve – BM Gulvservice",
  description:
    "Professionel gulvafhøvling og gulvafslibning af slidte, ujævne og beskadigede trægulve. Få en professionel vurdering og et uforpligtende tilbud hos BM Gulvservice.",
};

const warningSigns = [
  {
    number: "01",
    title: "Dybe ridser og skader",
    description:
      "Gulvet har dybe ridser, hakker, mærker eller omfattende overfladeskader, som almindelig slibning ikke kan fjerne.",
  },
  {
    number: "02",
    title: "Ujævn gulvoverflade",
    description:
      "Gulvet har tydelige niveauforskelle, ujævnheder eller områder, hvor træets overflade er blevet beskadiget.",
  },
  {
    number: "03",
    title: "Gamle belægninger",
    description:
      "Genstridige lag af gammel maling, lak eller andre overfladebehandlinger sidder fast på træet.",
  },
  {
    number: "04",
    title: "Lim og spartelrester",
    description:
      "Rester af gammel lim, spartelmasse eller andre materialer gør det vanskeligt at opnå en ensartet overflade.",
  },
  {
    number: "05",
    title: "Fugt og andre påvirkninger",
    description:
      "Træoverfladen har synlige skader efter fugt eller andre påvirkninger, som kræver en mere omfattende renovering.",
  },
  {
    number: "06",
    title: "Almindelig slibning er ikke nok",
    description:
      "En almindelig gulvafslibning kan ikke fjerne de eksisterende skader eller skabe det ønskede resultat.",
  },
];

const process = [
  {
    number: "01",
    title: "Gennemgang og vurdering",
    description:
      "Vi undersøger træsorten, gulvets konstruktion, tykkelse, tidligere behandlinger og de eksisterende skader. Herefter vurderer vi, om gulvafhøvling er nødvendig.",
  },
  {
    number: "02",
    title: "Forberedelse af gulvet",
    description:
      "Vi klargør arbejdsområdet og kontrollerer gulvet for søm, skruer og andre metaldele, så arbejdet kan udføres sikkert og præcist.",
  },
  {
    number: "03",
    title: "Professionel gulvafhøvling",
    description:
      "Med specialmaskiner fjerner vi kontrolleret det nødvendige lag af træets overflade. Vi arbejder præcist og undgår at fjerne mere materiale end nødvendigt.",
  },
  {
    number: "04",
    title: "Efterfølgende gulvafslibning",
    description:
      "Efter afhøvlingen sliber vi gulvet i flere trin. Spor fra afhøvlingen fjernes, og overfladen bliver glat og ensartet. Kanter og hjørner får særlig opmærksomhed.",
  },
  {
    number: "05",
    title: "Overfladebehandling",
    description:
      "Når gulvet er klargjort, vælger vi den rette behandling. Afhængigt af gulvtype og dine ønsker kan vi afslutte med lak, olie eller en anden egnet behandling.",
  },
];

const treatments = [
  {
    number: "01",
    title: "Lakbehandling",
    description:
      "Lak skaber en beskyttende overflade, der gør gulvet mere modstandsdygtigt over for daglig slitage. Du kan vælge mellem forskellige glansgrader fra mat til blank.",
    icon: ShieldCheck,
    href: "/ydelser/efterbehandling/lakbehandling",
  },
  {
    number: "02",
    title: "Oliebehandling",
    description:
      "Olie fremhæver træets naturlige struktur og giver gulvet et varmt og autentisk udtryk med synlige årer og nuancer.",
    icon: Layers3,
    href: "/ydelser/efterbehandling/oliebehandling",
  },
  {
    number: "03",
    title: "Tilpasset udseende",
    description:
      "Med den rette efterbehandling kan gulvets udtryk tilpasses dine ønsker, eksempelvis et lysere, mere naturligt eller mørkere resultat.",
    icon: Sparkles,
    href: "/ydelser/efterbehandling",
  },
];

const differences = [
  {
    title: "Gulvafslibning",
    subtitle: "Den skånsomme løsning",
    description:
      "Ved gulvafslibning fjernes et tyndt lag af træets overflade. Metoden er velegnet til almindelige brugsspor, mindre ridser, gammel overfladebehandling og mindre ujævnheder.",
    points: [
      "Fjerner overfladiske ridser",
      "Fjerner gammel lak og olie",
      "Forbedrer gulvets overflade",
      "Skånsom behandling af træet",
    ],
  },
  {
    title: "Gulvafhøvling",
    subtitle: "Den mere omfattende løsning",
    description:
      "Ved gulvafhøvling fjernes et tykkere lag af træets overflade. Metoden anvendes ved dybere skader, større ujævnheder og genstridige belægninger.",
    points: [
      "Fjerner dybere skader",
      "Udjævner større niveauforskelle",
      "Fjerner genstridige belægninger",
      "Skaber grundlag for ny behandling",
    ],
  },
];

const faqs = [
  {
    question: "Hvad er forskellen på gulvafhøvling og gulvafslibning?",
    answer:
      "Gulvafslibning fjerner et tyndt lag af træets overflade og bruges til almindelig slitage og mindre ridser. Gulvafhøvling er mere omfattende og fjerner et tykkere lag træ, når gulvet har dybere skader, større ujævnheder eller genstridige belægninger.",
  },
  {
    question: "Kan alle trægulve afhøvles?",
    answer:
      "Nej. Gulvets konstruktion, træets tykkelse og den generelle tilstand skal vurderes først. Hvis gulvet er for tyndt, revnet eller fugtskadet, er afhøvling ikke nødvendigvis den rette løsning.",
  },
  {
    question: "Kan et meget slidt parketgulv reddes?",
    answer:
      "I mange tilfælde kan et meget slidt parketgulv renoveres med professionel afhøvling og efterfølgende behandling. Det afhænger dog af træets faktiske tilstand og materialetykkelse.",
  },
  {
    question: "Hvilken behandling kan gulvet få efter afhøvling?",
    answer:
      "Efter afhøvling og afslibning kan gulvet blandt andet behandles med lak eller olie. Valget afhænger af træsorten, rummets anvendelse, ønsket udseende og behovet for vedligeholdelse.",
  },
  {
    question: "Kan jeg selv udføre gulvafhøvling?",
    answer:
      "Gulvafhøvling kræver professionelt udstyr, erfaring og teknisk viden. Forkert brug af maskiner kan give dybe mærker, ujævnheder og permanente skader på gulvet. Derfor anbefales professionel udførelse.",
  },
];

export default function AfslibningAfhoevlingPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/service-gulvafslibning.jpg"
            alt="Professionel renovering og afhøvling af trægulv"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            BM GULVSERVICE · PROFESSIONEL GULVRENOVERING
          </span>

          <h1>
            Gulvafhøvling
            <span> & gulvafslibning</span>
          </h1>

          <p>
            Giv selv de mest slidte og ujævne trægulve nyt liv.
            Vi renoverer beskadigede gulve med professionelt
            håndværk, præcision og den rette behandling.
          </p>

          <div className={styles.heroActions}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Få et gratis tilbud
              <ArrowUpRight size={18} />
            </Link>

            <a href="#process" className={styles.secondaryButton}>
              Se vores arbejdsproces
            </a>
          </div>

          <div className={styles.heroTrust}>
            <span><Check size={15} /> Professionel vurdering</span>
            <span><Check size={15} /> Specialudstyr</span>
            <span><Check size={15} /> Fokus på kvalitet</span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>GULVAFHØVLING</span>
          <span className={styles.introLine} />
          <span className={styles.introSmall}>
            RENOVERING AF SLIDTE TRÆGULVE
          </span>
        </div>

        <div className={styles.introContent}>
          <h2>
            Effektiv renovering af
            <span> slidte og ujævne trægulve</span>
          </h2>

          <p>
            Når trægulvet er kraftigt slidt, ujævnt eller dækket
            af genstridige lag af gammel maling, lak, lim eller
            andre belægninger, er almindelig gulvafslibning ikke
            altid tilstrækkelig. I disse tilfælde kan gulvafhøvling
            være en effektiv løsning.
          </p>

          <p>
            Ved gulvafhøvling fjernes et kontrolleret lag af
            træets overflade. Det gør det muligt at fjerne større
            ujævnheder, dybe ridser, gamle belægninger og andre
            skader, som ikke kan fjernes ved almindelig slibning.
          </p>

          <p>
            Inden arbejdet begynder, vurderer vi altid gulvets
            tilstand og mulighederne for behandling. Målet er at
            bevare og genoprette det eksisterende trægulv uden
            unødvendig udskiftning.
          </p>
        </div>
      </section>

      {/* WARNING SIGNS */}
      <section className={styles.signs}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>HVORNÅR ER DET NØDVENDIGT?</span>

          <h2>
            Hvornår kræver gulvet
            <span> gulvafhøvling?</span>
          </h2>

          <p>
            Ikke alle slidte trægulve kræver afhøvling. I mange
            tilfælde er almindelig gulvafslibning tilstrækkelig.
            Men nogle gulve har brug for en mere omfattende behandling.
          </p>
        </div>

        <div className={styles.signsGrid}>
          {warningSigns.map((item) => (
            <article className={styles.signCard} key={item.number}>
              <span className={styles.cardNumber}>{item.number}</span>

              <div className={styles.signIcon}>
                <Check size={20} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.notice}>
          <ShieldCheck size={25} />
          <p>
            Gulvafhøvling er ikke automatisk den rigtige løsning
            til alle gulve. Træets tykkelse, konstruktion og
            skadernes omfang skal altid vurderes inden arbejdet.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.process} id="process">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>VORES ARBEJDSPROCES</span>

          <h2>
            Sådan foregår en
            <span> professionel gulvafhøvling</span>
          </h2>

          <p>
            En grundig og kontrolleret arbejdsproces er afgørende
            for et flot og holdbart resultat.
          </p>
        </div>

        <div className={styles.processLayout}>
          <div className={styles.processImage}>
            <Image
              src="/images/service-gulvafslibning.jpg"
              alt="Professionelt udstyr til behandling af trægulve"
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
            />

            <div className={styles.imageCaption}>
              <span>BM GULVSERVICE</span>
              <strong>Præcision i hvert trin.</strong>
            </div>
          </div>

          <div className={styles.processList}>
            {process.map((step) => (
              <article className={styles.processItem} key={step.number}>
                <span className={styles.processNumber}>
                  {step.number}
                </span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TREATMENT */}
      <section className={styles.treatment}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>EFTERBEHANDLING</span>

          <h2>
            Giv gulvet den rette
            <span> beskyttelse og finish</span>
          </h2>

          <p>
            Når afhøvling og afslibning er afsluttet, er det
            vigtigt at vælge en overfladebehandling, der passer
            til gulvet og dine ønsker.
          </p>
        </div>

        <div className={styles.treatmentGrid}>
          {treatments.map((item) => {
            const Icon = item.icon;

            return (
              <article className={styles.treatmentCard} key={item.number}>
                <span className={styles.treatmentNumber}>
                  {item.number}
                </span>

                <div className={styles.treatmentIcon}>
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <Link href={item.href} className={styles.cardLink}>
                  Læs mere
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* COMPARISON */}
      <section className={styles.comparison}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>FORSTÅ FORSKELLEN</span>

          <h2>
            Gulvafhøvling eller
            <span> gulvafslibning?</span>
          </h2>

          <p>
            De to metoder bruges begge til renovering af trægulve,
            men de har forskellige formål og anvendelsesområder.
          </p>
        </div>

        <div className={styles.comparisonGrid}>
          {differences.map((item, index) => (
            <article
              className={`${styles.comparisonCard} ${
                index === 1 ? styles.comparisonFeatured : ""
              }`}
              key={item.title}
            >
              <span className={styles.comparisonSubtitle}>
                {item.subtitle}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className={styles.comparisonDivider} />

              <ul>
                {item.points.map((point) => (
                  <li key={point}>
                    <Check size={17} />
                    {point}
                  </li>
                ))}
              </ul>

              <span className={styles.comparisonBottom}>
                {index === 0
                  ? "Mindre omfattende behandling"
                  : "Til mere krævende gulve"}
              </span>
            </article>
          ))}
        </div>

        <p className={styles.comparisonNote}>
          Valget afhænger altid af gulvets faktiske tilstand.
          Hvis almindelig afslibning er tilstrækkelig, er der
          ingen grund til at vælge en mere omfattende behandling.
        </p>
      </section>

      {/* RESTORE FLOOR */}
      <section className={styles.restore}>
        <div className={styles.restoreVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Trægulv med naturlig træstruktur"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />

          <div className={styles.visualBadge}>
            <Sparkles size={30} />
            <strong>Nyt liv</strong>
            <span>Til dit eksisterende trægulv</span>
          </div>
        </div>

        <div className={styles.restoreContent}>
          <span className={styles.eyebrow}>
            BEVAR DIT EKSISTERENDE GULV
          </span>

          <h2>
            Kan et meget slidt
            <span> parketgulv reddes?</span>
          </h2>

          <p>
            I mange tilfælde er svaret ja. Selv når et
            parketgulv fremstår meget slidt, kan professionel
            gulvafhøvling og efterfølgende behandling forbedre
            både udseendet og gulvets funktionalitet betydeligt.
          </p>

          <p>
            Det endelige resultat afhænger dog af træets faktiske
            tilstand. Hvis parkettet eller gulvbrædderne er for
            tynde, revnede, fugtskadede eller ikke har tilstrækkelig
            materialetykkelse, er afhøvling ikke nødvendigvis den
            rette løsning.
          </p>

          <p>
            Derfor er en professionel vurdering inden arbejdets
            start afgørende. På den måde undgår du unødvendige
            indgreb og får anbefalet den løsning, der passer
            bedst til dit gulv.
          </p>

          <Link href="/kontakt" className={styles.textLink}>
            Få vurderet dit gulv
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* PROFESSIONAL */}
      <section className={styles.professional}>
        <div className={styles.professionalContent}>
          <span className={styles.eyebrow}>
            PROFESSIONELT HÅNDVÆRK
          </span>

          <h2>
            Hvorfor vælge professionel
            <span> gulvafhøvling?</span>
          </h2>

          <p>
            Gulvafhøvling kan umiddelbart virke som en enkel opgave,
            men arbejdet kræver erfaring, teknisk viden og
            professionelt udstyr.
          </p>

          <p>
            Forkert brug af maskinerne kan medføre ujævn afhøvling,
            dybe mærker, skader på parkettet eller en unødvendig
            reduktion af gulvets tykkelse. Sådanne fejl kan være
            vanskelige og i nogle tilfælde umulige at udbedre.
          </p>

          <p>
            Derfor anbefales det at overlade arbejdet til erfarne
            fagfolk, der kan vurdere gulvets tilstand korrekt og
            sikre en præcis behandling gennem hele processen.
          </p>

          <Link href="/kontakt" className={styles.textLink}>
            Kontakt os for rådgivning
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className={styles.professionalImage}>
          <Image
            src="/images/service-gulvafslibning.jpg"
            alt="Professionelt gulvarbejde hos BM Gulvservice"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>GODE SPØRGSMÅL OG SVAR</span>

          <h2>
            Ofte stillede
            <span> spørgsmål</span>
          </h2>

          <p>
            Her finder du svar på nogle af de mest almindelige
            spørgsmål om gulvafhøvling og renovering af trægulve.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((item, index) => (
            <details className={styles.faqItem} key={item.question}>
              <summary>
                <span className={styles.faqNumber}>
                  0{index + 1}
                </span>

                <strong>{item.question}</strong>

                <span className={styles.faqPlus}>+</span>
              </summary>

              <div className={styles.faqAnswer}>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className={styles.related}>
        <div>
          <span className={styles.eyebrow}>SE OGSÅ</span>

          <h2>
            Find den rette
            <span> behandling til dit gulv</span>
          </h2>
        </div>

        <div className={styles.relatedLinks}>
          <Link href="/ydelser/vi-udforer/slibning">
            Slibning
            <ArrowUpRight size={18} />
          </Link>

          <Link href="/ydelser/vi-udforer/letslibning">
            Letslibning
            <ArrowUpRight size={18} />
          </Link>

          <Link href="/ydelser/efterbehandling/lakbehandling">
            Lakbehandling
            <ArrowUpRight size={18} />
          </Link>

          <Link href="/ydelser/efterbehandling/oliebehandling">
            Oliebehandling
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>
            BM GULVSERVICE · VI HJÆLPER DIG VIDERE
          </span>

          <h2>
            Giv ikke op på dit gamle gulv.
            <span> Giv det nyt liv!</span>
          </h2>

          <p>
            Har dit trægulv dybe ridser, større ujævnheder eller
            gamle belægninger? Kontakt os for en professionel
            vurdering og et uforpligtende tilbud.
          </p>
        </div>

        <div className={styles.ctaActions}>
          <Link href="/kontakt" className={styles.ctaButton}>
            Få et uforpligtende tilbud
            <ArrowUpRight size={19} />
          </Link>

          <a href="tel:+4552659452" className={styles.phoneLink}>
            <Phone size={15} />
            +45 52 65 94 52
          </a>
        </div>
      </section>

    </main>
  );
}
