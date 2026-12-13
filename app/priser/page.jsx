
import Link from "next/link";
import Image from "next/image";
import styles from "./Priser.module.scss";

const prices = [
  {
    title: "Slibning af trapper",
    price: "350",
    unit: "",
    description:
      "Professionel slibning af trapper, så træets overflade får et fornyet og pænt udtryk.",
    image: "/images/pris-trappe.jpg",
    featured: false,
  },
  {
    title: "Ridsning og slibning",
    price: "4.700",
    unit: "fra 10 m²",
    description:
      "Klargøring og slibning af gulvet med fokus på en jævn og ensartet overflade.",
    image: "/images/pris-slibning.jpg",
    featured: false,
  },
  {
    title: "Ren slibning",
    price: "3.700",
    unit: "fra 40 m²",
    description:
      "Slibning af trægulvet, når overfladen skal fornyes og gøres klar til den ønskede behandling.",
    image: "/images/pris-ren-slibning.jpg",
    featured: true,
  },
  {
    title: "Naturlig olie",
    price: "8.400",
    unit: "fra 55 m²",
    description:
      "Oliebehandling, der fremhæver træets naturlige struktur og giver gulvet et varmt udtryk.",
    image: "/images/pris-naturlig-olie.jpg",
    featured: false,
  },
  {
    title: "Naturlig mat",
    price: "9.100",
    unit: "fra 55 m²",
    description:
      "En naturlig, mat overflade, der bevarer træets karakter og giver et roligt udtryk.",
    image: "/images/pris-naturlig-mat.jpg",
    featured: false,
  },
  {
    title: "Hvid lud",
    price: "10.700",
    unit: "fra 75 m²",
    description:
      "Ludbehandling, der hjælper med at bevare træets lyse udseende og et klassisk nordisk look.",
    image: "/images/pris-hvid-lud.jpg",
    featured: false,
  },
  {
    title: "Hvid mat",
    price: "5.100",
    unit: "fra 25 m²",
    description:
      "En lys, mat gulvoverflade med et enkelt og moderne udtryk.",
    image: "/images/pris-hvid-mat.jpg",
    featured: false,
  },
  {
    title: "Slibning af terrasse",
    price: "8.700",
    unit: "fra 55 m²",
    description:
      "Slibning af træterrassen, så træets overflade bliver frisket op og klar til videre behandling.",
    image: "/images/pris-terrasse.jpg",
    featured: false,
  },
  {
    title: "Slibning af bordplade",
    price: "2.900",
    unit: "",
    description:
      "Slibning af træbordplader, der trænger til en fornyelse og en pænere overflade.",
    image: "/images/pris-bordplade.jpg",
    featured: false,
  },
];

const priceFactors = [
  {
    number: "01",
    title: "Gulvets størrelse",
    text: "Antallet af kvadratmeter har betydning for både materialeforbrug og arbejdets samlede omfang.",
  },
  {
    number: "02",
    title: "Gulvets nuværende stand",
    text: "Ridser, ujævnheder, misfarvninger og tidligere behandlinger kan påvirke, hvor meget forarbejde der er nødvendigt.",
  },
  {
    number: "03",
    title: "Valg af behandling",
    text: "Olie, lud og matte behandlinger har forskellige egenskaber og materialebehov.",
  },
  {
    number: "04",
    title: "Forberedelse og slibning",
    text: "Omfanget af rengøring, klargøring og slibning afhænger af gulvets aktuelle overflade.",
  },
];

const steps = [
  {
    number: "01",
    title: "Kontakt os",
    text: "Fortæl os om din opgave, gulvets størrelse og hvilken behandling du overvejer.",
  },
  {
    number: "02",
    title: "Vi vurderer opgaven",
    text: "Vi gennemgår oplysningerne og vurderer, hvilken løsning der passer bedst til gulvet.",
  },
  {
    number: "03",
    title: "Du får et tilbud",
    text: "Du modtager et tilbud med en pris, der tager udgangspunkt i din konkrete opgave.",
  },
];

const faqs = [
  {
    question: "Er priserne faste?",
    answer:
      "Priserne på siden er fra-priser og fungerer som vejledende priseksempler. Den endelige pris afhænger blandt andet af gulvets størrelse, stand og den behandling, der skal udføres.",
  },
  {
    question: "Hvordan får jeg en præcis pris?",
    answer:
      "Kontakt os med oplysninger om opgaven, gulvarealet og den ønskede behandling. Så kan vi vurdere arbejdet og give dig et tilbud.",
  },
  {
    question: "Hvad har betydning for prisen på gulvslibning?",
    answer:
      "Prisen afhænger blandt andet af antal kvadratmeter, gulvets nuværende stand, tidligere overfladebehandling og hvor meget forberedelse der er nødvendig.",
  },
  {
    question: "Kan jeg få tilbud på en anden behandling?",
    answer:
      "Ja. Kontakt os gerne, hvis du ønsker en anden behandling eller har en opgave, som ikke fremgår af prisoversigten.",
  },
  {
    question: "Kan I give en pris på slibning af trapper og bordplader?",
    answer:
      "Ja. Vi har angivet fra-priser på både slibning af trapper og bordplader. Den konkrete pris afhænger af opgavens omfang og overfladens tilstand.",
  },
  {
    question: "Hvad skal jeg oplyse, når jeg beder om et tilbud?",
    answer:
      "Det er en hjælp, hvis du oplyser gulvets størrelse, hvilken type gulv du har, den nuværende overflades tilstand og hvilken behandling du ønsker. Du må også gerne sende billeder.",
  },
];

export default function Priser() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/images/priser-hero.jpg"
          alt="Smukt slebet og behandlet trægulv"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>GENNEMSIGTIGE PRISER</span>
            <h1>
              Priser på gulvslibning
              <span> og gulvbehandling</span>
            </h1>
            <p>
              Se vores priseksempler på slibning og behandling af trægulve.
              Vi hjælper dig med at finde den rigtige løsning til dit gulv
              og giver dig et tilbud på din konkrete opgave.
            </p>
            <div className={styles.heroActions}>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et tilbud
              </Link>
              <a href="#priseksempler" className={styles.secondaryButton}>
                Se vores priser
              </a>
            </div>
            <div className={styles.heroTrust}>
              <span>Overskuelige priseksempler</span>
              <span>Individuel vurdering</span>
              <span>Tilbud på din opgave</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.priceSection} id="priseksempler">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowDark}>VORES PRISER</span>
            <h2>Priseksempler på vores gulvopgaver</h2>
            <p>
              Her kan du se vores vejledende fra-priser på udvalgte
              behandlinger. Den endelige pris afhænger af opgavens størrelse
              og gulvets aktuelle stand.
            </p>
          </div>

          <div className={styles.priceGrid}>
            {prices.map((item) => (
              <article
                className={`${styles.priceCard} ${
                  item.featured ? styles.featuredCard : ""
                }`}
                key={item.title}
              >
                <div className={styles.cardImage}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    className={styles.coverImage}
                  />
                  {item.featured && (
                    <span className={styles.popularLabel}>PRISEKSEMPEL</span>
                  )}
                </div>
                <div className={styles.cardContent}>
                  <h3>{item.title}</h3>
                  <p className={styles.cardDescription}>{item.description}</p>
                  <div className={styles.priceBottom}>
                    <div className={styles.priceValue}>
                      <span className={styles.fromLabel}>Fra</span>
                      <strong>{item.price} kr.</strong>
                      {item.unit && (
                        <span className={styles.priceUnit}>{item.unit}</span>
                      )}
                    </div>
                    <Link
                      href="/kontakt"
                      className={styles.cardLink}
                      aria-label={`Få tilbud på ${item.title}`}
                    >
                      Få tilbud <span>→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className={styles.priceDisclaimer}>
            Alle priser er angivet som fra-priser. Kontakt os for en konkret
            vurdering og et tilbud på netop din opgave.
          </p>
        </div>
      </section>

      <section className={styles.introSection}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image
                src="/images/priser-detail.jpg"
                alt="Detalje af et smukt behandlet trægulv"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                className={styles.coverImage}
              />
            </div>
            <div className={styles.introContent}>
              <span className={styles.eyebrowDark}>EN PRIS TIL DIN OPGAVE</span>
              <h2>Ingen gulve er helt ens – derfor varierer prisen</h2>
              <p>
                To trægulve kan se ens ud ved første øjekast, men have
                forskellige behov. Gulvets træsort, tidligere behandling og
                nuværende stand har betydning for, hvordan arbejdet skal
                udføres.
              </p>
              <p>
                Derfor bruger vi priseksempler som vejledning. Når vi kender
                detaljerne om din opgave, kan vi bedre vurdere arbejdets
                omfang og finde den rette behandling.
              </p>
              <p>
                Vores mål er, at du får en løsning, der passer til både
                gulvet og dine ønsker til det færdige resultat.
              </p>
              <Link href="/kontakt" className={styles.textLink}>
                Kontakt os for et tilbud <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.factorsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowDark}>HVAD BESTEMMER PRISEN?</span>
            <h2>Sådan finder vi frem til prisen</h2>
            <p>
              Vi ser på flere forhold, før vi beregner prisen på din
              gulvopgave.
            </p>
          </div>
          <div className={styles.factorsGrid}>
            {priceFactors.map((item) => (
              <article className={styles.factorCard} key={item.number}>
                <span className={styles.factorNumber}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>NEMT OG OVERSKUELIGT</span>
            <h2>Sådan får du et tilbud</h2>
            <p>
              Det skal være enkelt at komme videre med dit gulvprojekt.
              Vi hjælper dig gennem processen.
            </p>
          </div>
          <div className={styles.stepsGrid}>
            {steps.map((step) => (
              <article className={styles.stepCard} key={step.number}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className={styles.processButton}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Indhent et uforpligtende tilbud
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.qualitySection}>
        <div className={styles.container}>
          <div className={styles.qualityGrid}>
            <div>
              <span className={styles.eyebrowDark}>KVALITET OG RESULTAT</span>
              <h2>Den rigtige behandling handler om mere end prisen</h2>
              <p>
                Et flot og holdbart gulvresultat kræver, at både forarbejde
                og efterbehandling passer til gulvets materiale og tilstand.
                Det er vigtigt at vælge en løsning, der giver mening på lang
                sigt.
              </p>
              <p>
                Vi tager udgangspunkt i din opgave og hjælper med at finde
                den behandling, der passer til dine ønsker og gulvets behov.
              </p>
            </div>
            <div className={styles.qualityImage}>
              <Image
                src="/images/priser-kvalitet.jpg"
                alt="Professionelt behandlet trægulv"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                className={styles.coverImage}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowDark}>FAQ</span>
            <h2>Ofte stillede spørgsmål om priser</h2>
            <p>
              Har du spørgsmål til vores priser eller til, hvordan vi
              beregner et tilbud? Her finder du svar på de mest almindelige
              spørgsmål.
            </p>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details className={styles.faqItem} key={faq.question}>
                <summary>
                  <span>{faq.question}</span>
                  <span className={styles.faqIcon}>+</span>
                </summary>
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <Image
          src="/images/priser-cta.jpg"
          alt="Lyst trægulv i en moderne bolig"
          fill
          sizes="100vw"
          className={styles.ctaImage}
        />
        <div className={styles.ctaOverlay} />
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <span className={styles.eyebrow}>SKAL VI HJÆLPE DIG?</span>
            <h2>Få en pris på dit gulvprojekt</h2>
            <p>
              Uanset om du skal have slebet gulve, behandlet en terrasse
              eller fornyet en bordplade, hjælper vi dig med at finde den
              rigtige løsning.
            </p>
            <p>
              Kontakt os i dag, så tager vi en snak om din opgave og giver
              dig et tilbud.
            </p>
            <Link href="/kontakt" className={styles.primaryButton}>
              Kontakt os
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}