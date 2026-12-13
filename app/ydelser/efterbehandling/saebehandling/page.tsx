
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Saebebehandling.module.scss";

const benefits = [
  {
    number: "01",
    title: "Naturligt og mat udseende",
    text: "Sæbebehandling bevarer træets autentiske karakter og fremhæver årer, struktur og naturlige variationer.",
  },
  {
    number: "02",
    title: "Lyst og nordisk udtryk",
    text: "En klassisk løsning til lyse trægulve og skandinaviske hjem med fokus på naturlige materialer.",
  },
  {
    number: "03",
    title: "Løbende beskyttelse",
    text: "Regelmæssig vask med den rette gulvsæbe hjælper med at opbygge og vedligeholde en beskyttende sæbefilm.",
  },
  {
    number: "04",
    title: "Lokal vedligeholdelse",
    text: "Mindre områder kan i mange tilfælde vedligeholdes særskilt afhængigt af gulvets tilstand.",
  },
  {
    number: "05",
    title: "Ingen blank lakoverflade",
    text: "Behandlingen er ideel, hvis du ønsker et naturligt udtryk uden en traditionel lakeret overflade.",
  },
  {
    number: "06",
    title: "Naturlig patina",
    text: "Trægulvet udvikler karakter over tid, hvor små variationer bliver en del af gulvets udtryk.",
  },
];

const suitableFloors = [
  "Fyrretræsgulve",
  "Grantræsgulve",
  "Massive plankegulve",
  "Massive parketgulve",
  "Andre egnede, ubehandlede trægulve",
];

const processSteps = [
  {
    number: "01",
    title: "Vurdering af gulvets tilstand",
    text: "Vi undersøger træsort, overflade og eksisterende behandling. Det er vigtigt at afklare, om gulvet er ubehandlet, sæbebehandlet, olieret eller lakeret.",
  },
  {
    number: "02",
    title: "Gulvafslibning og klargøring",
    text: "Hvis gulvet har gammel behandling, misfarvninger, ridser eller tydelige brugsspor, kan afslibning være nødvendig for at skabe et ensartet underlag.",
  },
  {
    number: "03",
    title: "Grundig rengøring",
    text: "Efter afslibningen fjerner vi slibestøv og rester grundigt. Overfladen skal være ren og korrekt forberedt.",
  },
  {
    number: "04",
    title: "Påføring af gulvsæbe",
    text: "Den valgte gulvsæbe blandes og påføres efter producentens anvisninger. Vi tilpasser sæbetypen til træsorten og det ønskede udtryk.",
  },
  {
    number: "05",
    title: "Tørring og eventuel gentagelse",
    text: "Gulvet får den nødvendige tørretid. Afhængigt af træets sugeevne og produktets anvisninger kan flere behandlinger være nødvendige.",
  },
  {
    number: "06",
    title: "Afsluttende kontrol",
    text: "Vi kontrollerer overfladen, så behandlingen fremstår ensartet, og gulvet er klar til den efterfølgende vedligeholdelse.",
  },
];

const faqs = [
  {
    question: "Hvad gør sæbebehandling ved et trægulv?",
    answer:
      "Sæbebehandling hjælper med at bevare træets naturlige, matte udseende. Ved regelmæssig vask med egnet gulvsæbe opbygges en beskyttende sæbefilm, som begrænser almindeligt snavs på overfladen.",
  },
  {
    question: "Er sæbebehandling en lige så stærk beskyttelse som lak?",
    answer:
      "Nej. Sæbebehandling beskytter ikke på samme måde som lak eller olie. Den kræver løbende pleje og regelmæssig vask med egnede plejeprodukter.",
  },
  {
    question: "Hvad er forskellen på natursæbe og hvidpigmenteret sæbe?",
    answer:
      "Natursæbe bevarer træets naturlige farve og varme udtryk. Hvidpigmenteret sæbe kan give gulvet et lysere og mere afdæmpet udseende.",
  },
  {
    question: "Hvilke gulve egner sig til sæbebehandling?",
    answer:
      "Sæbebehandling anvendes især til massive trægulve som fyrretræ, gran og massive plankegulve. Gulvets konstruktion og overfladens tilstand bør altid vurderes først.",
  },
  {
    question: "Kan sæbebehandling fjerne gulnets udseende?",
    answer:
      "Hvidpigmenteret sæbe kan give et lysere og mere afdæmpet udtryk. Det endelige resultat afhænger dog af træsorten og gulvets udgangspunkt.",
  },
  {
    question: "Hvor længe holder sæbebehandling?",
    answer:
      "Sæbebehandling vedligeholdes løbende gennem vask med den rette gulvsæbe. Beskyttelsen afhænger derfor blandt andet af brug, rengøring og den regelmæssige pleje.",
  },
];

const comparisons = [
  {
    number: "01",
    title: "Sæbebehandling",
    text: "Giver et naturligt, mat udtryk. Beskyttelsen vedligeholdes gennem regelmæssig vask med gulvsæbe.",
  },
  {
    number: "02",
    title: "Oliebehandling",
    text: "Olien trænger ind i træet og mætter overfladen. Behandlingen kræver periodisk genoliering.",
  },
  {
    number: "03",
    title: "Lakbehandling",
    text: "Giver en mere lukket overflade, som generelt er lettere at rengøre og kræver mindre løbende overfladepleje.",
  },
];

const maintenanceTips = [
  "Brug gulvsæbe, der er beregnet til sæbebehandlede trægulve.",
  "Vask efter behov med korrekt blanding og dosering.",
  "Brug en hårdt opvredet moppe eller klud.",
  "Undgå at efterlade store mængder vand på gulvet.",
  "Fjern sand og støv regelmæssigt.",
  "Brug filtpuder under stole og møbler.",
  "Tør spildte væsker op så hurtigt som muligt.",
  "Undgå rengøringsmidler, der kan forstyrre sæbefilmen.",
];

export default function Saebebehandling() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/images/saebebehandling-hero.jpg"
          alt="Lyst trægulv med naturlig sæbebehandling"
          fill
          priority
          className={styles.heroImage}
          sizes="100vw"
        />
        <div className={styles.heroOverlay} />

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>
              Naturlig gulvbehandling
            </span>
            <h1>
              Sæbebehandling af trægulve
              <span> – naturlig beskyttelse og et smukt, mat udtryk</span>
            </h1>
            <p>
              Bevar træets autentiske udseende med en klassisk behandling,
              der fremhæver gulvets naturlige struktur og giver et roligt,
              nordisk udtryk.
            </p>

            <div className={styles.heroActions}>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et uforpligtende tilbud
              </Link>
              <a href="#saebebehandling" className={styles.secondaryButton}>
                Læs mere
              </a>
            </div>

            <div className={styles.heroTrust}>
              <span>Naturligt udtryk</span>
              <span>Mat overflade</span>
              <span>Klassisk behandling</span>
            </div>
          </div>
        </div>

        <div className={styles.heroBottom}>
          <span>01 / Naturlig overflade</span>
          <span>Trægulve med karakter</span>
        </div>
      </section>

      <section className={styles.intro} id="saebebehandling">
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <span className={styles.eyebrow}>Naturlig skønhed</span>
              <h2>
                Et naturligt trægulv med
                <span> et smukt, mat udtryk</span>
              </h2>
              <p>
                Et smukt trægulv skaber varme, karakter og en naturlig
                atmosfære i hjemmet. Hvis du ønsker at bevare træets
                autentiske udseende og samtidig give overfladen en naturlig
                beskyttelse, er sæbebehandling en klassisk og gennemprøvet
                løsning.
              </p>
              <p>
                Sæbebehandling er især populær i skandinaviske hjem, hvor
                lyse nuancer, naturlige materialer og et mat udtryk spiller
                en central rolle. Den særlige sæbepleje hjælper med at
                beskytte gulvet mod almindeligt snavs og daglig brug.
              </p>
              <p>
                Med korrekt behandling og regelmæssig vedligeholdelse kan
                gulvet bevare sin naturlige skønhed og udvikle en flot
                patina over tid.
              </p>
              <Link href="/kontakt" className={styles.textLink}>
                Kontakt os om sæbebehandling <span>↗</span>
              </Link>
            </div>

            <div className={styles.introVisual}>
              <div className={styles.introImage}>
                <Image
                  src="/images/saebebehandling-detail.jpg"
                  alt="Detalje af et naturligt sæbebehandlet trægulv"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.imageNote}>
                <span className={styles.imageNoteIcon}>✳</span>
                <div>
                  <strong>Naturlig overflade</strong>
                  <span>Træets struktur bevares synlig</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.whatIs}>
        <div className={styles.container}>
          <div className={styles.whatIsGrid}>
            <div>
              <span className={styles.eyebrow}>Behandlingen</span>
              <h2>Hvad er sæbebehandling af trægulve?</h2>
            </div>
            <div className={styles.whatIsText}>
              <p>
                Sæbebehandling er en traditionel metode til behandling og
                vedligeholdelse af ubehandlede trægulve. Behandlingen udføres
                med en særlig gulvsæbe, der er udviklet til træoverflader
                og anvendes til at mætte og beskytte træet.
              </p>
              <p>
                Når sæben anvendes korrekt og regelmæssigt, opbygges der
                gradvist en beskyttende sæbefilm på overfladen. Denne hjælper
                med at gøre gulvet mindre modtageligt over for almindeligt
                snavs og gør den løbende rengøring lettere.
              </p>
              <p>
                Sæbebehandling er særligt velegnet til dig, der ønsker et
                naturligt gulv uden den mere lukkede overflade, som lak giver.
                Behandlingen kræver dog løbende pleje.
              </p>
              <div className={styles.whatIsNote}>
                <strong>Vigtigt at vide</strong>
                <p>
                  Sæbebehandling beskytter ikke gulvet på samme måde som lak
                  eller olie. Regelmæssig pleje med egnede produkter er
                  afgørende for at bevare beskyttelsen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.benefits}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Fordelene</span>
            <h2>Fordele ved sæbebehandling</h2>
            <p>
              En klassisk gulvbehandling til dig, der ønsker at bevare
              træets naturlige karakter.
            </p>
          </div>

          <div className={styles.benefitGrid}>
            {benefits.map((benefit) => (
              <article className={styles.benefitCard} key={benefit.number}>
                <div className={styles.benefitTop}>
                  <span>{benefit.number}</span>
                  <span className={styles.benefitMark}>✳</span>
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.suitable}>
        <div className={styles.container}>
          <div className={styles.suitableGrid}>
            <div className={styles.suitableText}>
              <span className={styles.eyebrow}>Træsorter og gulvtyper</span>
              <h2>Hvilke trægulve egner sig til sæbebehandling?</h2>
              <p>
                Sæbebehandling anvendes især til massive trægulve, hvor
                træets naturlige overflade og struktur ønskes bevaret.
              </p>
              <p>
                Lyse nåletræsgulve er særligt populære, fordi sæben kan
                bidrage til at bevare det lyse og naturlige udtryk.
              </p>
              <p>
                Det er vigtigt at vurdere træsorten og gulvets konstruktion
                inden behandlingen. Ikke alle lamel- og parketgulve er
                egnede til samme behandling.
              </p>
            </div>

            <div className={styles.suitablePanel}>
              <h3>Velegnede gulvtyper</h3>
              <ul>
                {suitableFloors.map((floor) => (
                  <li key={floor}>
                    <span>↗</span>
                    {floor}
                  </li>
                ))}
              </ul>
              <div className={styles.suitableFoot}>
                Den rette behandling starter altid med en vurdering af gulvet.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.process}>
        <div className={styles.container}>
          <div className={styles.processHeader}>
            <div>
              <span className={styles.eyebrow}>Fra start til slut</span>
              <h2>Sådan foregår professionel sæbebehandling</h2>
            </div>
            <p>
              Forberedelsen og den korrekte udførelse er afgørende for
              at opnå en ensartet overflade og en god beskyttelse.
            </p>
          </div>

          <div className={styles.processLayout}>
            <div className={styles.processImage}>
              <Image
                src="/images/saebebehandling-process.jpg"
                alt="Professionel behandling af trægulv"
                fill
                sizes="(max-width: 760px) 100vw, 40vw"
              />
              <div className={styles.processImageLabel}>
                <span>Professionel udførelse</span>
                <strong>Et godt resultat begynder med forberedelsen</strong>
              </div>
            </div>

            <div className={styles.processList}>
              {processSteps.map((step) => (
                <article className={styles.processStep} key={step.number}>
                  <span className={styles.processNumber}>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.soapTypes}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Vælg det rette udtryk</span>
            <h2>Hvid sæbe eller natursæbe?</h2>
            <p>
              Valget af sæbe har stor betydning for gulvets endelige
              udseende. Den rette løsning afhænger af træsorten og dine ønsker.
            </p>
          </div>

          <div className={styles.soapGrid}>
            <article className={styles.soapCard}>
              <div className={styles.soapImage}>
                <Image
                  src="/images/saebe-natur.jpg"
                  alt="Trægulv behandlet med natursæbe"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.soapContent}>
                <span className={styles.eyebrow}>Klassisk og varmt</span>
                <h3>Natursæbe</h3>
                <p>
                  Natursæbe anvendes, når du ønsker at bevare træets naturlige
                  farve og varme udtryk. Den passer godt til et klassisk
                  trægulv, hvor træets egne nuancer får lov til at træde frem.
                </p>
              </div>
            </article>

            <article className={styles.soapCard}>
              <div className={styles.soapImage}>
                <Image
                  src="/images/saebe-hvid.jpg"
                  alt="Lyst trægulv behandlet med hvidpigmenteret sæbe"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.soapContent}>
                <span className={styles.eyebrow}>Lyst og nordisk</span>
                <h3>Hvidpigmenteret sæbe</h3>
                <p>
                  Hvidpigmenteret sæbe indeholder hvide pigmenter, som kan
                  give gulvet et lysere og mere afdæmpet udseende. Resultatet
                  afhænger af træsorten og gulvets udgangspunkt.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.special}>
        <div className={styles.container}>
          <div className={styles.specialGrid}>
            <div className={styles.specialImage}>
              <Image
                src="/images/saebebehandling-fyr.jpg"
                alt="Lyst fyrretræsgulv med sæbebehandling"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <div className={styles.specialText}>
              <span className={styles.eyebrow}>Populære gulvtyper</span>
              <h2>Sæbebehandling af fyrretræsgulve</h2>
              <p>
                Fyrretræ er en klassisk træsort i mange danske boliger.
                Det har et varmt og naturligt udseende, men kan med tiden
                ændre farve og blive mere gulligt.
              </p>
              <p>
                Sæbebehandling er populær til fyrretræsgulve, fordi den kan
                hjælpe med at bevare træets lyse karakter og give overfladen
                en naturlig beskyttelse.
              </p>
              <p>
                Hvidpigmenteret sæbe kan give et lysere udtryk, mens
                natursæbe fremhæver træets varme nuancer. Da fyrretræ er
                relativt blødt, er regelmæssig pleje særlig vigtig.
              </p>
            </div>
          </div>

          <div className={`${styles.specialGrid} ${styles.specialReverse}`}>
            <div className={styles.specialImage}>
              <Image
                src="/images/saebebehandling-plank.jpg"
                alt="Massivt plankegulv med naturlig overflade"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <div className={styles.specialText}>
              <span className={styles.eyebrow}>Massive trægulve</span>
              <h2>Sæbebehandling af plankegulve</h2>
              <p>
                Et massivt plankegulv har en særlig karakter, hvor træets
                årer, knaster og farvevariationer bidrager til rummets
                samlede udtryk.
              </p>
              <p>
                Med sæbebehandling kan plankegulvet bevare sin naturlige
                overflade og få et mat og harmonisk udseende.
              </p>
              <p>
                Inden behandlingen påbegyndes, vurderes plankernes tilstand
                og eventuelle tidligere behandlinger.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.comparison}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Find den rette behandling</span>
            <h2>Sæbe, olie eller lak?</h2>
            <p>
              De forskellige behandlinger giver forskellige overflader
              og stiller forskellige krav til den løbende vedligeholdelse.
            </p>
          </div>

          <div className={styles.comparisonGrid}>
            {comparisons.map((item) => (
              <article className={styles.comparisonCard} key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className={styles.comparisonTableWrap}>
            <table className={styles.comparisonTable}>
              <thead>
                <tr>
                  <th>Sæbebehandling</th>
                  <th>Oliebehandling</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Naturligt, mat udtryk</td>
                  <td>Mere mættet træudtryk</td>
                </tr>
                <tr>
                  <td>Beskyttelse vedligeholdes gennem sæbevask</td>
                  <td>Beskyttelse vedligeholdes med oliepleje</td>
                </tr>
                <tr>
                  <td>Regelmæssig vask med gulvsæbe</td>
                  <td>Periodisk genoliering</td>
                </tr>
                <tr>
                  <td>Klassisk, naturligt gulv</td>
                  <td>Olieret overflade</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.comparisonNote}>
            <strong>Hvad med lak?</strong>
            <p>
              Et lakeret gulv har en mere lukket overflade, som generelt
              er lettere at rengøre og kræver mindre løbende overfladepleje.
              Sæbebehandling er til dig, der prioriterer træets naturlige
              karakter og et mat udtryk.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.maintenance}>
        <div className={styles.container}>
          <div className={styles.maintenanceGrid}>
            <div className={styles.maintenanceText}>
              <span className={styles.eyebrow}>Pleje og vedligeholdelse</span>
              <h2>Sådan vedligeholder du et sæbebehandlet trægulv</h2>
              <p>
                Korrekt vedligeholdelse er afgørende for at bevare gulvet
                pænt og modstandsdygtigt. Regelmæssig vask med en egnet
                gulvsæbe hjælper med at opbygge og vedligeholde den
                beskyttende sæbefilm.
              </p>
              <p>
                Brug altid produkter, der er beregnet til sæbebehandlede
                trægulve, og følg producentens anbefalinger for blanding
                og dosering.
              </p>
              <div className={styles.maintenanceWarning}>
                <strong>Undgå for meget sæbe</strong>
                <p>
                  En for kraftig blanding kan efterlade rester på overfladen
                  og give et ujævnt udseende.
                </p>
              </div>
            </div>

            <div className={styles.maintenancePanel}>
              <h3>Gode råd til den daglige pleje</h3>
              <ul>
                {maintenanceTips.map((tip) => (
                  <li key={tip}>
                    <span>✓</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <div className={styles.container}>
          <div className={styles.faqGrid}>
            <div className={styles.faqIntro}>
              <span className={styles.eyebrow}>FAQ</span>
              <h2>Ofte stillede spørgsmål om sæbebehandling</h2>
              <p>
                Her finder du svar på nogle af de mest almindelige spørgsmål
                om sæbebehandlede trægulve.
              </p>
              <Link href="/kontakt" className={styles.textLink}>
                Har du flere spørgsmål? Kontakt os <span>↗</span>
              </Link>
            </div>

            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <article className={styles.faqItem} key={faq.question}>
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    aria-expanded={openFaq === index}
                  >
                    <span className={styles.faqNumber}>
                      0{index + 1}
                    </span>
                    <span>{faq.question}</span>
                    <span className={styles.faqIcon}>
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>
                  {openFaq === index && (
                    <div className={styles.faqAnswer}>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.finalCta}>
        <Image
          src="/images/saebebehandling-cta.jpg"
          alt="Smukt, naturligt trægulv i skandinavisk hjem"
          fill
          className={styles.finalCtaImage}
          sizes="100vw"
        />
        <div className={styles.finalCtaOverlay} />
        <div className={styles.container}>
          <div className={styles.finalCtaContent}>
            <span className={styles.eyebrow}>Lad os hjælpe dig</span>
            <h2>
              Giv dit trægulv et naturligt og tidløst udtryk
            </h2>
            <p>
              Kontakt os for en vurdering af dit gulv og mulighederne
              med professionel sæbebehandling.
            </p>
            <Link href="/kontakt" className={styles.primaryButton}>
              Få et uforpligtende tilbud
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
