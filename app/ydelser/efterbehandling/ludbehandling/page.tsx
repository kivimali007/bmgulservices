
import Image from "next/image";
import Link from "next/link";
import styles from "./Ludbehandling.module.scss";

const advantages = [
  {
    number: "01",
    title: "Lyst og naturligt udtryk",
    text: "Ludbehandling hjælper med at bevare træets lyse karakter og skabe et roligt, naturligt udtryk.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Mindre gulning",
    text: "Behandlingen begrænser den naturlige gulningsproces, som mange lyse træsorter udvikler over tid.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Skandinavisk stil",
    text: "Et lyst gulv passer godt til både moderne og klassiske boliger med et nordisk udtryk.",
    icon: "◇",
  },
  {
    number: "04",
    title: "Træets struktur bevares",
    text: "Træets naturlige årer, struktur og karakter forbliver synlige efter behandlingen.",
    icon: "⌁",
  },
  {
    number: "05",
    title: "Flere efterbehandlinger",
    text: "Lud kan kombineres med sæbe, olie eller lak afhængigt af det ønskede udseende og vedligeholdelse.",
    icon: "✓",
  },
];

const lyeTypes = [
  {
    number: "01",
    title: "Hvid lud",
    description:
      "Hvid lud anvendes ofte, når man ønsker et ekstra lyst gulv med et nordisk udtryk. Den hvide pigmentering kan hjælpe med at bevare et lyst udseende og reducere træets naturlige gulning.",
    detail: "Til et ekstra lyst udtryk",
    image: "/images/lud-hvid.jpg",
    alt: "Lyst trægulv behandlet med hvid lud",
  },
  {
    number: "02",
    title: "Naturlud",
    description:
      "Naturlud anvendes, når man ønsker at bevare træets lyse karakter uden at tilføre samme grad af hvid pigmentering som ved hvid lud.",
    detail: "Til et mere naturligt udtryk",
    image: "/images/lud-natur.jpg",
    alt: "Naturligt lyst trægulv behandlet med naturlud",
  },
  {
    number: "03",
    title: "Lud til forskellige træsorter",
    description:
      "Træsorter reagerer forskelligt på ludbehandling. Derfor skal løsningen vælges ud fra gulvets materiale, naturlige farve og det ønskede slutresultat.",
    detail: "Behandling tilpasset træet",
    image: "/images/lud-traesorter.jpg",
    alt: "Detalje af lyst egetræsgulv",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Vurdering af trægulvet",
    text: "Vi vurderer gulvets træsort, tilstand og eksisterende overflade. Det er vigtigt at vælge en ludtype, der passer til træet og det ønskede resultat.",
  },
  {
    number: "02",
    title: "Gulvafslibning",
    text: "Hvis gulvet har gammel lak, olie eller tydelige brugsspor, skal det som regel slibes, så den gamle behandling fjernes, og træet får en ensartet overflade.",
  },
  {
    number: "03",
    title: "Grundig rengøring",
    text: "Efter slibningen fjernes alt slibestøv og snavs. Træet skal være rent og klar til ludbehandlingen.",
  },
  {
    number: "04",
    title: "Påføring af lud",
    text: "Luden påføres jævnt og efter producentens anvisninger. Det er vigtigt at sikre en ensartet behandling, så gulvet får et harmonisk udtryk.",
  },
  {
    number: "05",
    title: "Tørring og efterbehandling",
    text: "Når luden er tør, afsluttes behandlingen normalt med sæbe, olie eller lak. Valget afhænger af den ønskede beskyttelse og det endelige udseende.",
  },
];

const finishingOptions = [
  {
    number: "01",
    title: "Ludbehandling med sæbe",
    label: "Naturligt og mat udtryk",
    text: "Ludbehandling med efterfølgende sæbebehandling er en klassisk løsning til dig, der ønsker et naturligt og mat trægulv. Sæben hjælper med at beskytte træets overflade og giver gulvet et lyst og traditionelt udtryk. Behandlingen kræver dog regelmæssig vedligeholdelse med egnede plejeprodukter.",
    image: "/images/lud-saebe.jpg",
    alt: "Lyst trægulv med lud- og sæbebehandling",
  },
  {
    number: "02",
    title: "Ludbehandling med olie",
    label: "Fremhævet træstruktur",
    text: "Hvis du ønsker et mere mættet og fremhævet træudtryk, kan lud kombineres med olie. Olien trænger ind i træet og giver en beskyttende behandling, samtidig med at træets struktur og naturlige karakter fremhæves. Det er vigtigt at vælge en olie, der passer til den anvendte lud og det ønskede slutresultat.",
    image: "/images/lud-olie.jpg",
    alt: "Trægulv med lud- og oliebehandling",
  },
  {
    number: "03",
    title: "Ludbehandling med lak",
    label: "Mere lukket overflade",
    text: "Lud kan også kombineres med en egnet lakbehandling, hvis du ønsker en mere lukket og slidstærk overflade. Denne løsning kan være relevant i rum, hvor gulvet udsættes for mere daglig belastning, og hvor nem rengøring prioriteres. Produkterne skal være kompatible og anvendes efter producentens anvisninger.",
    image: "/images/lud-lak.jpg",
    alt: "Lyst lakeret trægulv efter ludbehandling",
  },
];

const suitableFloors = [
  "Fyrretræsgulve",
  "Grantræsgulve",
  "Egetræsgulve",
  "Massive plankegulve",
  "Parketgulve",
  "Andre egnede trægulve",
];

const maintenanceTips = [
  "Støvsug eller fej gulvet regelmæssigt.",
  "Brug rengørings- og plejeprodukter, der passer til efterbehandlingen.",
  "Undgå store mængder vand ved gulvvask.",
  "Tør spildte væsker op så hurtigt som muligt.",
  "Beskyt gulvet mod sand og småpartikler.",
  "Sæt filtpuder under møbler for at reducere ridser.",
];

const priceFactors = [
  "Antal kvadratmeter",
  "Gulvets nuværende overfladebehandling",
  "Behov for gulvafslibning",
  "Valg af naturlud eller hvid lud",
  "Valg af efterbehandling med sæbe, olie eller lak",
  "Gulvets generelle tilstand og opgavens omfang",
];

const faqs = [
  {
    question: "Hvad gør lud ved et trægulv?",
    answer:
      "Lud påvirker træets naturlige farveudvikling og hjælper især med at begrænse den gulning, som kan opstå over tid. Behandlingen bruges ofte til at bevare et lyst og naturligt udtryk.",
  },
  {
    question: "Skal et ludbehandlet gulv efterbehandles?",
    answer:
      "Ja, lud fungerer normalt ikke som en selvstændig slidstærk overfladebehandling. Derfor kombineres den typisk med sæbe, olie eller en egnet lak.",
  },
  {
    question: "Hvad er forskellen på hvid lud og naturlud?",
    answer:
      "Hvid lud indeholder hvid pigmentering, som giver et lysere udtryk. Naturlud har et mere afdæmpet udseende og anvendes, når man ønsker at bevare træets naturlige karakter.",
  },
  {
    question: "Kan alle trægulve ludbehandles?",
    answer:
      "Nej, det afhænger af træsorten, gulvets konstruktion og overfladens tilstand. Det er vigtigt at vurdere gulvet, før man vælger behandling.",
  },
  {
    question: "Kan ludbehandling fjerne gulfarvning på et gammelt gulv?",
    answer:
      "Lud kan bidrage til et lysere udtryk, men gulvet skal normalt først slibes, hvis den eksisterende overflade er behandlet eller misfarvet. Det endelige resultat afhænger af træets tilstand og naturlige farve.",
  },
  {
    question: "Hvor længe holder ludbehandling?",
    answer:
      "Ludens primære funktion er at påvirke træets farveudvikling. Gulvets praktiske beskyttelse og behov for vedligeholdelse afhænger især af den efterfølgende behandling med sæbe, olie eller lak.",
  },
];

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div
      className={`${styles.sectionHeading} ${
        centered ? styles.centered : ""
      }`}
    >
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function CheckList({ items }) {
  return (
    <ul className={styles.checkList}>
      {items.map((item) => (
        <li key={item}>
          <span className={styles.checkIcon}>✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Ludbehandling() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/ludbehandling-hero.jpg"
            alt="Lyst trægulv med naturlig ludbehandling"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>
            Professionel gulvbehandling
          </span>

          <h1>
            Ludbehandling af trægulve
            <span> – bevar træets lyse og naturlige udseende</span>
          </h1>

          <p>
            Drømmer du om et lyst trægulv med et naturligt og nordisk udtryk?
            Med professionel ludbehandling kan du bevare træets lyse karakter
            og reducere den naturlige gulning, som ofte opstår med tiden.
          </p>

          <div className={styles.heroActions}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Få et uforpligtende tilbud <span>→</span>
            </Link>
            <a href="#fordele" className={styles.secondaryButton}>
              Læs mere om ludbehandling
            </a>
          </div>

          <div className={styles.heroTrust}>
            <span><i>✓</i> Lyst og naturligt udtryk</span>
            <span><i>✓</i> Behandling tilpasset træet</span>
            <span><i>✓</i> Professionel udførelse</span>
          </div>
        </div>

        <div className={styles.heroBottom}>
          <span>01 / 05</span>
          <span>Lyst · Naturligt · Nordisk</span>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <span className={styles.eyebrow}>Et lyst og tidløst gulv</span>
              <h2>
                Bevar træets naturlige karakter med
                <span> ludbehandling</span>
              </h2>
              <p>
                Ludbehandling er en populær metode til behandling af trægulve,
                især når man ønsker at bevare det lyse og elegante udtryk,
                der kendetegner den skandinaviske boligstil.
              </p>
              <p>
                Behandlingen anvendes typisk på ubehandlede eller nyslebne
                trægulve og hjælper med at begrænse træets naturlige
                farveændring. For at opnå en mere modstandsdygtig overflade
                kombineres ludbehandling normalt med en efterfølgende
                behandling med sæbe, olie eller lak.
              </p>
              <p>
                Uanset om du ønsker et klassisk lyst plankegulv eller et
                moderne, naturligt udtryk, er det vigtigt at vælge den rette
                behandling til træsorten og gulvets anvendelse.
              </p>
            </div>

            <div className={styles.introVisual}>
              <div className={styles.introImage}>
                <Image
                  src="/images/ludbehandling-detail.jpg"
                  alt="Lyst trægulv med naturligt udtryk"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.imageNote}>
                <span className={styles.imageNoteIcon}>✦</span>
                <div>
                  <strong>Et lyst nordisk udtryk</strong>
                  <span>Træets naturlige struktur bevares</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS LYE */}
      <section className={styles.whatIsLye}>
        <div className={styles.container}>
          <div className={styles.whatIsGrid}>
            <div className={styles.whatIsText}>
              <span className={styles.eyebrow}>Forstå behandlingen</span>
              <h2>Hvad er ludbehandling?</h2>
              <p>
                Ludbehandling er en overfladebehandling, der anvendes til at
                påvirke træets naturlige farveudvikling. Formålet er især at
                begrænse den gulning, som mange lyse træsorter udvikler, når
                de udsættes for lys og almindelig brug.
              </p>
              <p>
                Behandlingen er særligt relevant til lyse træsorter som fyr,
                gran og eg, afhængigt af det ønskede resultat og det anvendte
                produkt.
              </p>
              <p>
                Lud påføres typisk efter en grundig gulvafslibning, hvor den
                gamle overfladebehandling fjernes, og træet bliver gjort klar
                til den nye behandling.
              </p>
            </div>

            <div className={styles.whatIsNote}>
              <span className={styles.noteIcon}>i</span>
              <h3>Vigtigt at vide</h3>
              <p>
                Lud giver ikke i sig selv gulvet en færdig, slidstærk
                overflade. Derfor skal behandlingen normalt afsluttes med en
                passende beskyttelse, eksempelvis sæbe, olie eller lak.
              </p>
              <Link href="/kontakt" className={styles.textLink}>
                Få rådgivning om den rette behandling <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className={styles.advantages} id="fordele">
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Fordelene ved lud"
            title="Fordele ved ludbehandling af trægulve"
            text="Ludbehandling er et godt valg, hvis du ønsker at bevare træets lyse udseende og skabe en naturlig atmosfære i boligen."
            centered
          />

          <div className={styles.advantageGrid}>
            {advantages.map((item) => (
              <article className={styles.advantageCard} key={item.number}>
                <div className={styles.advantageTop}>
                  <span className={styles.advantageNumber}>{item.number}</span>
                  <span className={styles.advantageIcon}>{item.icon}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <p className={styles.advantagesBottom}>
            Det endelige resultat afhænger blandt andet af træsorten,
            ludtypen og den efterfølgende overfladebehandling.
          </p>
        </div>
      </section>

      {/* LYE TYPES */}
      <section className={styles.ludTypes}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Vælg det ønskede udtryk"
            title="Forskellige typer ludbehandling"
            text="Der findes forskellige typer ludprodukter, som kan give trægulvet forskellige nuancer og visuelle udtryk."
            centered
          />

          <div className={styles.ludGrid}>
            {lyeTypes.map((item) => (
              <article className={styles.ludCard} key={item.number}>
                <div className={styles.ludImage}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                  <span className={styles.ludNumber}>{item.number}</span>
                </div>
                <div className={styles.ludContent}>
                  <span className={styles.ludDetail}>{item.detail}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.process}>
        <div className={styles.container}>
          <div className={styles.processIntro}>
            <SectionHeading
              eyebrow="Fra forberedelse til færdigt gulv"
              title="Sådan foregår ludbehandling"
              text="For at opnå et flot og ensartet resultat kræver ludbehandling grundig forberedelse og korrekt udførelse."
            />
            <div className={styles.processSideNote}>
              <span>Vores arbejdsproces</span>
              <strong>Grundighed i hvert trin</strong>
              <p>
                Behandlingen tilpasses træsorten, gulvets tilstand og det
                ønskede slutresultat.
              </p>
            </div>
          </div>

          <div className={styles.processList}>
            {processSteps.map((step) => (
              <article className={styles.processStep} key={step.number}>
                <div className={styles.processStepNumber}>{step.number}</div>
                <div className={styles.processStepContent}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                <span className={styles.processArrow}>↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINISHING OPTIONS */}
      <section className={styles.finishing}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Den afsluttende beskyttelse"
            title="Ludbehandling med sæbe, olie eller lak"
            text="Ludbehandling skal normalt kombineres med en efterfølgende overfladebehandling, der beskytter gulvet mod daglig brug. Valget har betydning for både udseende, slidstyrke og vedligeholdelse."
            centered
          />

          <div className={styles.finishingList}>
            {finishingOptions.map((item, index) => (
              <article
                className={`${styles.finishingCard} ${
                  index % 2 !== 0 ? styles.finishingReverse : ""
                }`}
                key={item.number}
              >
                <div className={styles.finishingImage}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                  <span>{item.number}</span>
                </div>
                <div className={styles.finishingText}>
                  <span className={styles.finishingLabel}>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUITABLE FLOORS */}
      <section className={styles.suitable}>
        <div className={styles.container}>
          <div className={styles.suitableGrid}>
            <div className={styles.suitableText}>
              <span className={styles.eyebrow}>Muligheder og materialer</span>
              <h2>Hvilke trægulve egner sig til ludbehandling?</h2>
              <p>
                Ludbehandling anvendes især på lyse trægulve, hvor man ønsker
                at bevare træets naturlige farve og begrænse gulning.
              </p>
              <p>
                Det er dog ikke alle gulve, der egner sig til samme type
                ludbehandling. Derfor bør gulvets materiale og tilstand altid
                vurderes, inden arbejdet påbegyndes.
              </p>
            </div>

            <div className={styles.suitableList}>
              <h3>Ludbehandling kan være relevant for:</h3>
              {suitableFloors.map((floor, index) => (
                <div className={styles.suitableItem} key={floor}>
                  <span>0{index + 1}</span>
                  <strong>{floor}</strong>
                  <i>✓</i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className={styles.comparison}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Vælg den rette løsning"
            title="Ludbehandling eller almindelig gulvbehandling?"
            text="Ludbehandling adskiller sig fra traditionelle overfladebehandlinger ved primært at påvirke træets farveudvikling frem for at fungere som den endelige beskyttelse."
            centered
          />

          <div className={styles.comparisonGrid}>
            <article className={styles.comparisonCard}>
              <span className={styles.comparisonNumber}>01</span>
              <h3>Ludbehandling</h3>
              <p>
                Lud bruges til at bevare eller påvirke træets lyse udseende
                og begrænse den naturlige gulning.
              </p>
              <ul>
                <li>Fokus på træets farveudvikling</li>
                <li>Bevarer et lyst og naturligt udtryk</li>
                <li>Fremhæver træets naturlige struktur</li>
                <li>Skal normalt kombineres med efterbehandling</li>
              </ul>
            </article>

            <article className={styles.comparisonCard}>
              <span className={styles.comparisonNumber}>02</span>
              <h3>Almindelig overfladebehandling</h3>
              <p>
                Lak og olie anvendes primært til at beskytte gulvets
                overflade mod daglig brug og slid.
              </p>
              <ul>
                <li>Fokus på overfladens beskyttelse</li>
                <li>Tilpasses gulvets anvendelse</li>
                <li>Kan give forskellige visuelle udtryk</li>
                <li>Har forskellige krav til vedligeholdelse</li>
              </ul>
            </article>
          </div>

          <p className={styles.comparisonNote}>
            Hvis du ønsker et lyst trægulv med et naturligt udtryk, kan
            ludbehandling være en god løsning. Hvis du prioriterer minimal
            vedligeholdelse, kan en anden kombination af overfladebehandlinger
            være mere relevant.
          </p>
        </div>
      </section>

      {/* MAINTENANCE */}
      <section className={styles.maintenance}>
        <div className={styles.container}>
          <div className={styles.maintenanceGrid}>
            <div className={styles.maintenanceText}>
              <span className={styles.eyebrow}>Pas godt på dit gulv</span>
              <h2>Vedligeholdelse af et ludbehandlet trægulv</h2>
              <p>
                Vedligeholdelsen afhænger af, hvilken efterbehandling der er
                valgt. Et ludbehandlet gulv med sæbe kræver typisk hyppigere
                pleje end et gulv, der er afsluttet med lak.
              </p>
              <p>
                Uanset behandlingen er det vigtigt at anvende produkter, der
                passer til gulvets overflade.
              </p>
              <div className={styles.maintenanceImage}>
                <Image
                  src="/images/lud-vedligeholdelse.jpg"
                  alt="Lyst og velholdt ludbehandlet trægulv"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className={styles.maintenanceChecklist}>
              <h3>Gode vaner i hverdagen</h3>
              <CheckList items={maintenanceTips} />
            </div>
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className={styles.price}>
        <div className={styles.container}>
          <div className={styles.priceGrid}>
            <div className={styles.priceText}>
              <span className={styles.eyebrow}>Pris og tilbud</span>
              <h2>Hvad koster ludbehandling af trægulve?</h2>
              <p>
                Prisen på ludbehandling afhænger af gulvets størrelse,
                træsort, tilstand og den valgte efterbehandling.
              </p>
              <p>
                Hvis gulvet allerede er slebet og klar til behandling, kan
                opgaven være mindre omfattende end en komplet renovering.
              </p>
              <p>
                Kontakt os gerne for en vurdering af dit gulv og et tilbud
                på ludbehandling.
              </p>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et uforpligtende tilbud <span>→</span>
              </Link>
            </div>

            <div className={styles.priceFactors}>
              <h3>Faktorer, der påvirker prisen</h3>
              {priceFactors.map((factor, index) => (
                <div className={styles.priceFactor} key={factor}>
                  <span>0{index + 1}</span>
                  <strong>{factor}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <div className={styles.faqGrid}>
            <div className={styles.faqIntro}>
              <span className={styles.eyebrow}>FAQ</span>
              <h2>Ofte stillede spørgsmål om ludbehandling</h2>
              <p>
                Her finder du svar på nogle af de mest almindelige spørgsmål
                om ludbehandling af trægulve.
              </p>
              <Link href="/kontakt" className={styles.textLink}>
                Har du flere spørgsmål? Kontakt os <span>→</span>
              </Link>
            </div>

            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <details className={styles.faqItem} key={faq.question}>
                  <summary>
                    <span className={styles.faqNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong>{faq.question}</strong>
                    <span className={styles.faqToggle}>+</span>
                  </summary>
                  <div className={styles.faqAnswer}>
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.finalCtaImage}>
          <Image
            src="/images/ludbehandling-cta.jpg"
            alt="Lyst naturligt trægulv i skandinavisk bolig"
            fill
            sizes="100vw"
          />
        </div>
        <div className={styles.finalCtaOverlay} />

        <div className={styles.finalCtaContent}>
          <span className={styles.eyebrow}>Vi hjælper dig godt videre</span>
          <h2>Få professionel ludbehandling af dit trægulv</h2>
          <p>
            Ønsker du et lyst trægulv med et naturligt og elegant udtryk? Med
            den rette ludbehandling kan du bevare træets lyse karakter og
            skabe en flot overflade, der passer til din bolig.
          </p>
          <p>
            Vi hjælper dig med at vælge den rette behandling ud fra træsort,
            gulvets tilstand og dine ønsker til det færdige resultat.
          </p>
          <Link href="/kontakt" className={styles.primaryButton}>
            Kontakt os for et uforpligtende tilbud <span>→</span>
          </Link>
          <strong className={styles.finalCtaStatement}>
            Giv dit trægulv et lyst, naturligt og tidløst udtryk.
          </strong>
        </div>
      </section>
    </main>
  );
}
