
import Image from "next/image";
import Link from "next/link";
import styles from "./Lakbehandling.module.scss";

const advantages = [
  {
    number: "01",
    title: "Slidstærk overflade",
    text: "Lak beskytter træet mod almindelig daglig slitage og gør gulvet mere modstandsdygtigt over for brug.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Nem rengøring",
    text: "Den lakerede overflade er nem at holde ren med regelmæssig støvsugning og korrekt gulvvask.",
    icon: "⌁",
  },
  {
    number: "03",
    title: "Beskyttelse mod snavs",
    text: "Laklaget danner en beskyttende barriere, som gør det vanskeligere for snavs at trænge ned i træet.",
    icon: "◈",
  },
  {
    number: "04",
    title: "Flot finish",
    text: "Vælg mellem forskellige glansgrader, så gulvets udtryk passer til din bolig eller dine lokaler.",
    icon: "◇",
  },
  {
    number: "05",
    title: "Mindre vedligeholdelse",
    text: "Et lakeret gulv kræver normalt mindre løbende overfladepleje end et olieret gulv.",
    icon: "✓",
  },
];

const lacquerTypes = [
  {
    number: "01",
    title: "Mat lak",
    description:
      "Mat lak giver gulvet et naturligt og afdæmpet udseende. Overfladen fremstår mindre blank, og træets struktur får lov til at være i fokus.",
    detail: "Et elegant og diskret udtryk",
    image: "/images/lak-mat.jpg",
    alt: "Trægulv med mat lakbehandling",
  },
  {
    number: "02",
    title: "Halvmat lak",
    description:
      "Halvmat lak giver en balance mellem et naturligt udtryk og en let glans. Den fremhæver træets overflade uden at gøre gulvet for blankt.",
    detail: "En alsidig løsning til mange hjem",
    image: "/images/lak-halvmat.jpg",
    alt: "Trægulv med halvmat lakbehandling",
  },
  {
    number: "03",
    title: "Blank lak",
    description:
      "Blank lak giver gulvet en mere skinnende overflade, som kan fremhæve træets farver og struktur på en anden måde.",
    detail: "Et mere skinnende og markant udtryk",
    image: "/images/lak-blank.jpg",
    alt: "Trægulv med blank lakbehandling",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Vurdering af gulvet",
    text: "Vi vurderer gulvets tilstand, træsort og eksisterende overfladebehandling. Det afgør, om gulvet kan behandles direkte, eller om det først skal slibes.",
  },
  {
    number: "02",
    title: "Gulvafslibning",
    text: "Hvis gulvet har gammel lak, ridser, misfarvninger eller tydelige brugsspor, kan en afslibning være nødvendig for at skabe et ensartet underlag.",
  },
  {
    number: "03",
    title: "Grundig rengøring",
    text: "Efter slibningen fjerner vi slibestøv og andre rester omhyggeligt. Underlaget skal være rent, før lakbehandlingen begynder.",
  },
  {
    number: "04",
    title: "Påføring af lak",
    text: "Den valgte lak påføres jævnt og efter producentens anvisninger. Antallet af lag afhænger af produktet og gulvets forhold.",
  },
  {
    number: "05",
    title: "Tørring og hærdning",
    text: "Lakken skal have den nødvendige tid til at tørre og hærde. Tørretid og tidspunktet for normal brug afhænger af det anvendte produkt.",
  },
];

const suitableFloors = [
  "Massive plankegulve",
  "Parketgulve",
  "Stavparket",
  "Lamellparket, hvis slidlaget tillader det",
  "Andre egnede trægulve",
];

const maintenanceTips = [
  "Støvsug eller fej gulvet regelmæssigt for at fjerne sand og småpartikler.",
  "Brug en let opvredet klud eller moppe ved gulvvask.",
  "Anvend rengøringsprodukter, der er beregnet til lakerede trægulve.",
  "Undgå store mængder vand på gulvet.",
  "Sæt filtpuder under stole og møbler.",
  "Brug dørmåtter for at begrænse mængden af sand og snavs.",
  "Undgå skrappe rengøringsmidler, der kan beskadige lakken.",
];

const priceFactors = [
  "Antal kvadratmeter",
  "Gulvets nuværende overfladebehandling",
  "Om der er behov for gulvafslibning",
  "Valg af lak og ønsket glansgrad",
  "Antallet af nødvendige lag",
  "Gulvets generelle tilstand",
];

const faqs = [
  {
    question: "Hvor mange lag lak skal et trægulv have?",
    answer:
      "Antallet af lag afhænger af den valgte lak, producentens anvisninger og gulvets anvendelse. Behandlingen skal udføres efter produktets anbefalinger for at sikre den ønskede beskyttelse.",
  },
  {
    question: "Hvor lang tid tager lakbehandling?",
    answer:
      "Tidsforbruget afhænger af gulvets størrelse, forberedelsen og den anvendte lak. Der skal også afsættes tid til tørring og hærdning mellem og efter behandlingerne.",
  },
  {
    question: "Hvornår må man gå på et nylakeret gulv?",
    answer:
      "Det afhænger af den anvendte lak. Følg altid producentens anvisninger om tørretid, forsigtig brug og tidspunktet for normal belastning.",
  },
  {
    question: "Kan man lakere et gulv uden først at slibe det?",
    answer:
      "Det kan i nogle tilfælde være muligt at foretage en egnet genbehandling, men det afhænger af den eksisterende lak, overfladens vedhæftning og gulvets tilstand. Hvis lakken er slidt eller beskadiget, kan en afslibning være nødvendig.",
  },
  {
    question: "Er mat eller blank lak bedst?",
    answer:
      "Der er ikke ét valg, der passer til alle gulve. Mat lak giver et mere afdæmpet udtryk, mens blank lak giver en mere skinnende overflade. Valget afhænger af din personlige stil og det ønskede resultat.",
  },
  {
    question: "Er et lakeret gulv nemt at vedligeholde?",
    answer:
      "Ja, lakerede gulve er generelt nemme at rengøre. Regelmæssig støvsugning, korrekt gulvvask og egnede plejeprodukter hjælper med at bevare overfladen.",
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

export default function Lakbehandling() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/lakbehandling-hero.jpg"
            alt="Smukt trægulv med professionel lakbehandling"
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
            Lakbehandling af trægulve
            <span> – effektiv beskyttelse og en flot finish</span>
          </h1>

          <p>
            Giv dit trægulv en slidstærk og beskyttende overflade, der
            fremhæver træets naturlige udseende og gør hverdagen lettere.
          </p>

          <div className={styles.heroActions}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Få et uforpligtende tilbud
              <span>→</span>
            </Link>
            <a href="#fordele" className={styles.secondaryButton}>
              Læs mere om lakbehandling
            </a>
          </div>

          <div className={styles.heroTrust}>
            <span>
              <i>✓</i> Professionel behandling
            </span>
            <span>
              <i>✓</i> Fokus på kvalitet
            </span>
            <span>
              <i>✓</i> Løsninger tilpasset dit gulv
            </span>
          </div>
        </div>

        <div className={styles.heroBottom}>
          <span>01 / 05</span>
          <span>Beskyttelse · Holdbarhed · Finish</span>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <span className={styles.eyebrow}>Den rette overflade</span>
              <h2>
                Giv dit trægulv en flot finish og
                <span> langvarig beskyttelse</span>
              </h2>
              <p>
                Et smukt trægulv fortjener en behandling, der både fremhæver
                træets naturlige udseende og beskytter overfladen mod
                hverdagens slid. Med professionel lakbehandling får dit
                trægulv en stærk og slidstærk overflade, som gør det mere
                modstandsdygtigt over for daglig brug og lettere at
                vedligeholde.
              </p>
              <p>
                Lakbehandling er en populær løsning til både private boliger
                og erhvervslokaler, hvor der stilles krav til holdbarhed,
                funktionalitet og et flot udtryk. Uanset om du har fået
                slebet dit gulv eller ønsker at forny en eksisterende
                overflade, er det vigtigt at vælge den rette behandling.
              </p>
              <p>
                Vi hjælper dig med at finde en løsning, der passer til
                gulvets træsort, tilstand og den daglige belastning.
              </p>
            </div>

            <div className={styles.introVisual}>
              <div className={styles.introImage}>
                <Image
                  src="/images/lakbehandling-detail.jpg"
                  alt="Detalje af et smukt lakeret trægulv"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.imageNote}>
                <span className={styles.imageNoteIcon}>✦</span>
                <div>
                  <strong>En finish, der gør en forskel</strong>
                  <span>Beskyttelse og et flot udtryk i hverdagen</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className={styles.advantages} id="fordele">
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Fordelene ved lak"
            title="Hvorfor vælge lakbehandling af trægulve?"
            text="Lak danner en beskyttende overflade oven på træet og hjælper med at beskytte gulvet mod almindelig slitage, snavs og daglig belastning."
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
            Lakbehandling er et godt valg, hvis du ønsker et trægulv, der
            kombinerer et flot udseende med praktisk beskyttelse.
          </p>
        </div>
      </section>

      {/* LACQUER TYPES */}
      <section className={styles.lacquerTypes}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Find det rette udtryk"
            title="Forskellige typer lakbehandling"
            text="Det rigtige valg af lak afhænger af dine ønsker til gulvets udseende og den belastning, det udsættes for i hverdagen."
            centered
          />

          <div className={styles.lacquerGrid}>
            {lacquerTypes.map((item) => (
              <article className={styles.lacquerCard} key={item.number}>
                <div className={styles.lacquerImage}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                  <span className={styles.lacquerNumber}>{item.number}</span>
                </div>
                <div className={styles.lacquerContent}>
                  <span className={styles.lacquerDetail}>{item.detail}</span>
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
              title="Sådan foregår en professionel lakbehandling"
              text="Et flot og holdbart resultat kræver korrekt forberedelse og en grundig udførelse. Lakken skal påføres på et rent, jævnt og korrekt forberedt underlag."
            />
            <div className={styles.processSideNote}>
              <span>Vores arbejdsproces</span>
              <strong>Grundighed i hvert trin</strong>
              <p>
                Behandlingen tilpasses altid gulvets tilstand og den valgte
                laktype.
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

      {/* AFTER SANDING */}
      <section className={styles.afterSanding}>
        <div className={styles.container}>
          <div className={styles.afterSandingGrid}>
            <div className={styles.afterSandingVisual}>
              <div className={styles.afterSandingImage}>
                <Image
                  src="/images/gulvafslibning-lak.jpg"
                  alt="Trægulv efter afslibning og lakbehandling"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.photoCaption}>
                <span>Fra slidt overflade</span>
                <span className={styles.captionLine} />
                <span>Til nyt udtryk</span>
              </div>
            </div>

            <div className={styles.afterSandingText}>
              <span className={styles.eyebrow}>Den perfekte afslutning</span>
              <h2>
                Lakbehandling efter
                <span> gulvafslibning</span>
              </h2>
              <p>
                Når et trægulv bliver slebet, fjernes den gamle
                overfladebehandling sammen med ridser og almindelige brugsspor,
                afhængigt af hvor dybt der slibes.
              </p>
              <p>
                Efterfølgende er det vigtigt at vælge en ny behandling, som
                beskytter træet og passer til rummets anvendelse.
              </p>
              <p>
                Lak er en af de mest anvendte løsninger efter gulvafslibning,
                fordi den danner en beskyttende overflade og gør den daglige
                rengøring lettere.
              </p>
              <p>
                Ved at kombinere en grundig gulvafslibning med den rette
                lakbehandling kan et slidt trægulv få et markant fornyet
                udseende.
              </p>
              <Link href="/kontakt" className={styles.textLink}>
                Få rådgivning om dit gulv <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SUITABLE FLOORS */}
      <section className={styles.suitable}>
        <div className={styles.container}>
          <div className={styles.suitableGrid}>
            <div className={styles.suitableText}>
              <span className={styles.eyebrow}>Muligheder og materialer</span>
              <h2>Hvilke gulve kan lakbehandles?</h2>
              <p>
                Mange typer trægulve kan lakbehandles, men det afhænger altid
                af træets tilstand, gulvets konstruktion og den eksisterende
                behandling.
              </p>
              <p>
                Det er vigtigt at vurdere gulvets slidlag og generelle
                tilstand, før arbejdet påbegyndes. Ikke alle gulve kan tåle
                gentagen afslibning.
              </p>
            </div>

            <div className={styles.suitableList}>
              <h3>Lakbehandling kan blandt andet være relevant for:</h3>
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

      {/* LACQUER VS OIL */}
      <section className={styles.comparison}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="To forskellige behandlinger"
            title="Lak eller olie – hvilken behandling skal du vælge?"
            text="Lak og olie er to forskellige former for overfladebehandling, som hver har deres fordele. Det bedste valg afhænger af dine ønsker, gulvets anvendelse og hvor meget tid du ønsker at bruge på vedligeholdelse."
            centered
          />

          <div className={styles.comparisonGrid}>
            <article className={styles.comparisonCard}>
              <div className={styles.comparisonHeader}>
                <span>01</span>
                <h3>Lakbehandling</h3>
              </div>
              <p>
                Lak lægger sig som et beskyttende lag oven på træet. Det gør
                overfladen mere modstandsdygtig over for almindelig slitage
                og nemmere at rengøre.
              </p>
              <ul>
                <li>Danner en beskyttende overflade</li>
                <li>Nem at rengøre i hverdagen</li>
                <li>Findes i forskellige glansgrader</li>
                <li>God til områder med almindelig daglig belastning</li>
              </ul>
            </article>

            <article className={styles.comparisonCard}>
              <div className={styles.comparisonHeader}>
                <span>02</span>
                <h3>Oliebehandling</h3>
              </div>
              <p>
                Olie trænger ind i træet og fremhæver dets naturlige struktur
                og karakter. Et olieret gulv kræver typisk mere løbende
                vedligeholdelse og periodisk genbehandling.
              </p>
              <ul>
                <li>Trænger ind i træet</li>
                <li>Kræver løbende pleje</li>
                <li>Giver et naturligt og varmt udtryk</li>
                <li>Mulighed for lokal vedligeholdelse afhængigt af skadens omfang</li>
              </ul>
            </article>
          </div>

          <p className={styles.comparisonNote}>
            Er du i tvivl om, hvilken behandling der passer bedst til dit gulv?
            Vi hjælper dig med at finde den rette løsning.
          </p>
        </div>
      </section>

      {/* MAINTENANCE */}
      <section className={styles.maintenance}>
        <div className={styles.container}>
          <div className={styles.maintenanceGrid}>
            <div className={styles.maintenanceText}>
              <span className={styles.eyebrow}>Pas godt på dit gulv</span>
              <h2>Sådan vedligeholder du et lakeret trægulv</h2>
              <p>
                Selvom lak beskytter gulvet, er korrekt vedligeholdelse
                vigtig for at bevare overfladen pæn i mange år. Med nogle
                enkle vaner kan du hjælpe med at forlænge gulvets levetid.
              </p>
              <div className={styles.maintenanceImage}>
                <Image
                  src="/images/vedligeholdelse-traegulv.jpg"
                  alt="Velholdt lakeret trægulv i en lys bolig"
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

      {/* WHEN TO RE-TREAT */}
      <section className={styles.renewal}>
        <div className={styles.container}>
          <div className={styles.renewalContent}>
            <div className={styles.renewalText}>
              <span className={styles.eyebrow}>Tegn på slitage</span>
              <h2>Hvornår bør et lakeret gulv behandles igen?</h2>
              <p>
                Over tid bliver lakoverfladen naturligt påvirket af daglig
                brug. Ridser, slidte områder og en mat overflade kan være
                tegn på, at gulvet trænger til fornyelse.
              </p>
              <p>
                Hvis lakken er slidt igennem, kan træet blive mere udsat for
                snavs og fugt. Derfor er det en god idé at reagere, før
                skaderne bliver mere omfattende.
              </p>
              <p>
                Afhængigt af gulvets tilstand kan løsningen være en ny
                behandling, en mellemslibning eller en mere omfattende
                gulvafslibning efterfulgt af ny lak.
              </p>
              <p>
                Det er vigtigt at vælge den rigtige metode, så gulvet ikke
                behandles unødigt eller forkert.
              </p>
            </div>

            <div className={styles.renewalPoints}>
              <div>
                <span>01</span>
                <strong>Ridser i overfladen</strong>
                <p>Synlige ridser og mærker fra daglig brug.</p>
              </div>
              <div>
                <span>02</span>
                <strong>Matte og slidte områder</strong>
                <p>Overfladen har mistet noget af sit oprindelige udtryk.</p>
              </div>
              <div>
                <span>03</span>
                <strong>Slidt lak</strong>
                <p>Lakken er flere steder slidt igennem og beskytter ikke længere træet tilstrækkeligt.</p>
              </div>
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
              <h2>Hvad koster lakbehandling af trægulve?</h2>
              <p>
                Prisen på lakbehandling afhænger af gulvets størrelse,
                tilstand og den nødvendige forberedelse.
              </p>
              <p>
                Hvis gulvet allerede er slebet og klar til behandling, kan
                opgaven være mindre omfattende end en komplet renovering med
                afslibning og efterfølgende lakering.
              </p>
              <p>
                Kontakt os gerne for en vurdering af dit gulv og et tilbud
                på den rette behandling.
              </p>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et tilbud <span>→</span>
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
              <h2>Ofte stillede spørgsmål om lakbehandling</h2>
              <p>
                Her finder du svar på nogle af de mest almindelige spørgsmål
                om lakbehandling af trægulve.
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
            src="/images/lakbehandling-cta.jpg"
            alt="Flot færdigbehandlet trægulv"
            fill
            sizes="100vw"
          />
        </div>
        <div className={styles.finalCtaOverlay} />

        <div className={styles.finalCtaContent}>
          <span className={styles.eyebrow}>Vi hjælper dig godt videre</span>
          <h2>Få professionel lakbehandling af dit trægulv</h2>
          <p>
            Ønsker du et flottere og bedre beskyttet trægulv? Med den rette
            lakbehandling kan du give gulvet en ny overflade, der kombinerer
            et elegant udseende med praktisk beskyttelse i hverdagen.
          </p>
          <p>
            Vi hjælper dig med at finde den rigtige løsning ud fra gulvets
            tilstand, dine ønsker og rummets anvendelse.
          </p>
          <Link href="/kontakt" className={styles.primaryButton}>
            Kontakt os for et uforpligtende tilbud <span>→</span>
          </Link>
          <strong className={styles.finalCtaStatement}>
            Giv dit trægulv den beskyttelse og finish, det fortjener.
          </strong>
        </div>
      </section>
    </main>
  );
}
