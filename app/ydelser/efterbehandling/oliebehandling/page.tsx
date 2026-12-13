
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Oliebehandling.module.scss";

const benefits = [
  {
    number: "01",
    title: "Naturligt og eksklusivt udseende",
    text: "Olie fremhæver træets årer, struktur og naturlige farvespil. Resultatet er en levende overflade med masser af karakter.",
  },
  {
    number: "02",
    title: "Beskyttelse, der trænger ind",
    text: "Gulvolien trænger ind i træets porer og hjælper med at beskytte overfladen mod almindelig slitage og daglig brug.",
  },
  {
    number: "03",
    title: "Lokal vedligeholdelse",
    text: "Mindre slidte områder kan i mange tilfælde vedligeholdes eller genopfriskes lokalt.",
  },
  {
    number: "04",
    title: "Flere farver og finish",
    text: "Vælg mellem naturlig olie, hvidpigmenteret olie og farvede varianter, så gulvets udtryk passer til din bolig.",
  },
  {
    number: "05",
    title: "Behagelig overflade",
    text: "Et olieret trægulv har typisk en mat og naturlig overflade, hvor træets oprindelige karakter stadig er tydelig.",
  },
  {
    number: "06",
    title: "Træets struktur bevares",
    text: "Olie giver træet dybde og fremhæver materialets naturlige detaljer frem for at skjule dem bag en traditionel lakfilm.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Vurdering af gulvets tilstand",
    text: "Vi vurderer træsort, overflade, slid og tidligere behandling. Det afklares, om gulvet har behov for afslibning, eller om det kan klargøres på anden måde.",
  },
  {
    number: "02",
    title: "Slibning og klargøring",
    text: "Hvis gulvet er slidt, misfarvet eller har rester af en tidligere behandling, kan gulvafslibning være nødvendig. Efter slibningen fjernes støv grundigt.",
  },
  {
    number: "03",
    title: "Påføring af gulvolie",
    text: "Olien påføres og fordeles jævnt efter producentens anvisninger og med hensyn til træets egenskaber.",
  },
  {
    number: "04",
    title: "Indarbejdning og aftørring",
    text: "Afhængigt af olietype og metode arbejdes olien ind i overfladen. Overskydende olie fjernes, så der ikke efterlades et unødvendigt tykt eller ujævnt lag.",
  },
  {
    number: "05",
    title: "Tørring og hærdning",
    text: "Gulvet får den nødvendige tid til at tørre og hærde. Tørretiden afhænger blandt andet af olietype, temperatur, luftfugtighed og træets egenskaber.",
  },
];

const oilTypes = [
  {
    number: "01",
    title: "Naturlig olie",
    label: "Varmt og klassisk",
    image: "/images/olie-natur.jpg",
    alt: "Trægulv behandlet med naturlig gulvolie",
    text: "Naturlig gulvolie fremhæver træets varme toner og giver overfladen mere dybde. Et godt valg, hvis du ønsker et klassisk udtryk, hvor træets naturlige farver bliver mere fremtrædende.",
  },
  {
    number: "02",
    title: "Hvidpigmenteret olie",
    label: "Lyst og nordisk",
    image: "/images/olie-hvid.jpg",
    alt: "Lyst trægulv behandlet med hvidpigmenteret olie",
    text: "Hvid olie anvendes, når du ønsker et lysere og mere nordisk udtryk. Den kan dæmpe træets naturlige farveændringer og give overfladen et mere afdæmpet udseende.",
  },
  {
    number: "03",
    title: "Farvet olie",
    label: "Personligt udtryk",
    image: "/images/olie-farvet.jpg",
    alt: "Trægulv med farvet oliebehandling",
    text: "Farvet gulvolie kan bruges til at ændre eller tilpasse træets nuance. Det giver mulighed for et personligt udtryk, samtidig med at træets naturlige struktur fortsat er synlig.",
  },
];

const floorTypes = [
  {
    title: "Egetræsgulve",
    text: "Olie fremhæver egetræets karakteristiske årer og naturlige farvespil.",
  },
  {
    title: "Plankegulve",
    text: "Den naturlige struktur og de individuelle detaljer i plankerne bliver tydeligere.",
  },
  {
    title: "Parketgulve",
    text: "Olie kan give parketgulve et ensartet og varmt udtryk.",
  },
  {
    title: "Fyrretræsgulve",
    text: "Behandlingen fremhæver træets struktur, men det blødere træ kræver særlig opmærksomhed.",
  },
  {
    title: "Massive trægulve",
    text: "Mulighederne afhænger af træsorten og overfladens tilstand.",
  },
];

const maintenanceTips = [
  "Vælg rengøringsprodukter, der er beregnet til olierede trægulve.",
  "Undgå at vaske gulvet med store mængder vand.",
  "Brug en hårdt opvredet moppe.",
  "Fjern sand og små partikler regelmæssigt.",
  "Støvsug og tør gulvet efter behov.",
  "Brug filtpuder under stole og møbler.",
  "Tør spildte væsker op så hurtigt som muligt.",
  "Genopfrisk overfladen med passende vedligeholdelsesolie efter behov.",
];

const warningSigns = [
  "Gulvet har mistet sin oprindelige glød.",
  "Områder med meget trafik fremstår mere slidte.",
  "Træet virker tørt og mindre mættet.",
  "Overfladen optager lettere snavs og får synlige mærker.",
  "Den eksisterende oliebehandling giver ikke længere den ønskede beskyttelse.",
];

const faqs = [
  {
    question: "Hvor længe holder oliebehandling af trægulve?",
    answer:
      "Holdbarheden afhænger af gulvets belastning, træsort, olietype og vedligeholdelse. Områder med meget trafik kræver typisk hyppigere pleje end rum, der bruges mindre.",
  },
  {
    question: "Skal gulvet slibes før oliebehandling?",
    answer:
      "Ikke nødvendigvis. Hvis gulvet er nyt eller allerede har en egnet, velbevaret overflade, kan det i nogle tilfælde klargøres uden en fuld afslibning. Er gulvet slidt eller behandlet med en anden type overfladebehandling, kan afslibning være nødvendig.",
  },
  {
    question: "Kan man oliebehandle et gammelt trægulv?",
    answer:
      "Ja, mange ældre trægulve kan oliebehandles. Det afgørende er, om træet har tilstrækkelig tykkelse og er i en stand, hvor det kan klargøres korrekt.",
  },
  {
    question: "Hvad er forskellen på naturlig olie og hvid olie?",
    answer:
      "Naturlig olie fremhæver typisk træets varme nuancer, mens hvidpigmenteret olie giver et lysere og mere afdæmpet udtryk. Det endelige resultat afhænger af træsorten og den valgte olie.",
  },
  {
    question: "Er oliebehandlede gulve nemme at vedligeholde?",
    answer:
      "De kræver regelmæssig pleje med produkter, der er beregnet til olierede overflader. Til gengæld kan mindre slidte områder ofte genopfriskes uden at skulle behandle hele gulvet på ny.",
  },
  {
    question: "Kan man selv vedligeholde et oliebehandlet gulv?",
    answer:
      "Ja, den almindelige rengøring og løbende vedligeholdelse kan udføres selv med de rigtige produkter. En grundigere genbehandling kræver dog korrekt rengøring, forberedelse og påføring af olie.",
  },
  {
    question: "Kan oliebehandling ændre gulvets farve?",
    answer:
      "Ja. Olie kan fremhæve træets naturlige farve og give det et varmere udtryk. Med hvidpigmenteret eller farvet olie kan udseendet også tilpasses yderligere.",
  },
  {
    question: "Er oliebehandling velegnet til alle rum?",
    answer:
      "Olierede gulve kan anvendes i mange almindelige opholdsrum, men belastning og fugtpåvirkning skal tages i betragtning. Det er vigtigt at vælge den rette behandling og følge vedligeholdelsesanvisningerne.",
  },
];

export default function Oliebehandling() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <Image
          src="/images/oliebehandling-hero.jpg"
          alt="Smukt olieret trægulv i skandinavisk bolig"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>
              Naturlig gulvbehandling
            </span>
            <h1>
              Oliebehandling af trægulve
              <span> – naturlig beskyttelse med et eksklusivt udtryk</span>
            </h1>
            <p>
              Fremhæv træets naturlige karakter med en varm og beskyttende
              overflade, hvor struktur og årer fortsat er synlige.
            </p>

            <div className={styles.heroActions}>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et uforpligtende tilbud
              </Link>
              <a href="#oliebehandling" className={styles.secondaryButton}>
                Læs mere
              </a>
            </div>

            <div className={styles.heroTrust}>
              <span>Naturlig finish</span>
              <span>Flere olietyper</span>
              <span>Professionel behandling</span>
            </div>
          </div>
        </div>

        <div className={styles.heroBottom}>
          <span>01 / Oliebehandling</span>
          <span>Naturlig glød og beskyttelse</span>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro} id="oliebehandling">
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <span className={styles.eyebrow}>Naturlig skønhed</span>
              <h2>
                Giv træet dybde,
                <span> varme og karakter</span>
              </h2>
              <p>
                Et smukt trægulv fortjener en behandling, der fremhæver
                træets naturlige karakter og samtidig beskytter overfladen
                mod hverdagens påvirkninger.
              </p>
              <p>
                Med professionel oliebehandling får du en løsning, der
                kombinerer et varmt, naturligt udseende med en beskyttende
                overflade, hvor træets struktur og årer fortsat er synlige.
              </p>
              <p>
                Olien trænger ind i træets overflade, fremhæver materialets
                naturlige nuancer og giver gulvet et harmonisk udtryk med
                en smuk, typisk mat finish.
              </p>
              <Link href="/kontakt" className={styles.textLink}>
                Kontakt os om oliebehandling <span>↗</span>
              </Link>
            </div>

            <div className={styles.introVisual}>
              <div className={styles.introImage}>
                <Image
                  src="/images/oliebehandling-detail.jpg"
                  alt="Detalje af olieret trægulv med synlig træstruktur"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.imageNote}>
                <span className={styles.imageNoteIcon}>✳</span>
                <div>
                  <strong>Naturlig træstruktur</strong>
                  <span>Varm finish med synlige årer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS OIL */}
      <section className={styles.whatIs}>
        <div className={styles.container}>
          <div className={styles.whatIsGrid}>
            <div>
              <span className={styles.eyebrow}>Behandlingen</span>
              <h2>Hvad er oliebehandling af trægulve?</h2>
            </div>
            <div className={styles.whatIsText}>
              <p>
                Oliebehandling er en gulvbehandling, hvor en specialudviklet
                gulvolie arbejdes ind i træets overflade. I modsætning til
                lak, der danner en sammenhængende beskyttende film oven på
                træet, trænger olien ind i træets porer.
              </p>
              <p>
                Behandlingen fremhæver træets naturlige struktur og giver
                overfladen en dybere farvevirkning. Afhængigt af olietypen
                kan gulvet få et varmt, gyldent udtryk eller et lysere og
                mere afdæmpet udseende.
              </p>
              <p>
                En korrekt udført oliebehandling hjælper med at reducere
                træets optagelse af snavs og fugt fra daglig brug. Gulvet
                kan desuden vedligeholdes og genopfriskes efter behov.
              </p>
              <div className={styles.whatIsNote}>
                <strong>Naturligt udtryk og beskyttelse</strong>
                <p>
                  Oliebehandling er velegnet til dig, der ønsker et trægulv
                  med karakter, dybde og en overflade, der føles tæt på
                  det naturlige materiale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className={styles.benefits}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Fordelene</span>
            <h2>Fordele ved professionel oliebehandling</h2>
            <p>
              En behandling, der kombinerer naturlig skønhed, beskyttelse
              og fleksibel vedligeholdelse.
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

      {/* OIL TYPES */}
      <section className={styles.oilTypes}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Vælg det rette udtryk</span>
            <h2>Hvilken olie skal du vælge?</h2>
            <p>
              Den rigtige gulvolie afhænger af træsorten, gulvets nuværende
              udseende og dine ønsker til den færdige overflade.
            </p>
          </div>

          <div className={styles.oilGrid}>
            {oilTypes.map((oil) => (
              <article className={styles.oilCard} key={oil.number}>
                <div className={styles.oilImage}>
                  <Image
                    src={oil.image}
                    alt={oil.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                  <span className={styles.oilNumber}>{oil.number}</span>
                </div>
                <div className={styles.oilContent}>
                  <span className={styles.eyebrow}>{oil.label}</span>
                  <h3>{oil.title}</h3>
                  <p>{oil.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.process}>
        <div className={styles.container}>
          <div className={styles.processHeader}>
            <div>
              <span className={styles.eyebrow}>Fra start til slut</span>
              <h2>Sådan foregår professionel oliebehandling</h2>
            </div>
            <p>
              Forarbejdet, overfladens renhed og den korrekte påføring
              er afgørende for det endelige resultat.
            </p>
          </div>

          <div className={styles.processLayout}>
            <div className={styles.processImage}>
              <Image
                src="/images/oliebehandling-process.jpg"
                alt="Professionel oliebehandling af trægulv"
                fill
                sizes="(max-width: 760px) 100vw, 40vw"
              />
              <div className={styles.processImageLabel}>
                <span>Professionel udførelse</span>
                <strong>Det gode resultat begynder med forarbejdet</strong>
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

      {/* AFTER SANDING */}
      <section className={styles.afterSanding}>
        <div className={styles.container}>
          <div className={styles.afterGrid}>
            <div className={styles.afterImage}>
              <Image
                src="/images/olie-efter-slibning.jpg"
                alt="Nyslebet trægulv klar til oliebehandling"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <div className={styles.afterText}>
              <span className={styles.eyebrow}>Den perfekte kombination</span>
              <h2>Oliebehandling efter gulvafslibning</h2>
              <p>
                Når et trægulv er blevet slebet, er oliebehandling en oplagt
                mulighed for at give den nyslebne overflade et naturligt
                og beskyttende finish.
              </p>
              <p>
                Gulvafslibningen fjerner slid, gamle behandlinger og
                overfladiske misfarvninger, mens oliebehandlingen
                efterfølgende fremhæver træets struktur og beskytter
                den forberedte overflade.
              </p>
              <p>
                Kombinationen er særligt relevant, hvis du ønsker at
                forny et ældre gulv uden at ændre dets naturlige karakter.
              </p>
              <p>
                Det er vigtigt at vælge olie ud fra gulvets træsort og
                den ønskede finish, så resultatet bliver ensartet.
              </p>
              <Link href="/ydelser/vi-udforer/gulvafslibning" className={styles.textLink}>
                Læs mere om gulvafslibning <span>↗</span>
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
              <span className={styles.eyebrow}>Træsorter og gulvtyper</span>
              <h2>Hvilke trægulve egner sig til oliebehandling?</h2>
              <p>
                Oliebehandling kan anvendes på mange typer trægulve,
                men resultatet afhænger af træets egenskaber og
                gulvets konstruktion.
              </p>
              <p>
                Ikke alle gulve bør behandles på samme måde. Derfor bør
                gulvets materiale, tidligere behandling og generelle
                stand altid vurderes, før den endelige løsning vælges.
              </p>
            </div>

            <div className={styles.floorPanel}>
              {floorTypes.map((floor, index) => (
                <article className={styles.floorItem} key={floor.title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{floor.title}</h3>
                    <p>{floor.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OIL VS LACQUER */}
      <section className={styles.comparison}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Find den rette behandling</span>
            <h2>Oliebehandling eller lakbehandling?</h2>
            <p>
              Valget handler først og fremmest om, hvilket udtryk og
              hvilken type overfladebeskyttelse du ønsker.
            </p>
          </div>

          <div className={styles.comparisonGrid}>
            <article className={styles.comparisonCard}>
              <div className={styles.comparisonImage}>
                <Image
                  src="/images/olie-sammenligning.jpg"
                  alt="Naturligt olieret trægulv"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.comparisonContent}>
                <span className={styles.eyebrow}>Naturlig finish</span>
                <h3>Oliebehandling</h3>
                <p>
                  Olien trænger ind i træets porer og fremhæver materialets
                  naturlige struktur. Gulvet får typisk et mat og varmt
                  udseende, og mindre slidte områder kan i mange tilfælde
                  vedligeholdes lokalt.
                </p>
              </div>
            </article>

            <article className={styles.comparisonCard}>
              <div className={styles.comparisonImage}>
                <Image
                  src="/images/lak-sammenligning.jpg"
                  alt="Lakeret trægulv med ensartet overflade"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className={styles.comparisonContent}>
                <span className={styles.eyebrow}>Lukket overflade</span>
                <h3>Lakbehandling</h3>
                <p>
                  Lak danner en beskyttende overfladefilm oven på træet.
                  Den giver en mere lukket overflade, som generelt er
                  nemmere at rengøre og kræver mindre løbende olievedligeholdelse.
                </p>
              </div>
            </article>
          </div>

          <div className={styles.comparisonTableWrap}>
            <table className={styles.comparisonTable}>
              <thead>
                <tr>
                  <th>Oliebehandling</th>
                  <th>Lakbehandling</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Trænger ind i træets overflade</td>
                  <td>Danner en beskyttende film</td>
                </tr>
                <tr>
                  <td>Fremhæver træets naturlige struktur</td>
                  <td>Giver en mere lukket overflade</td>
                </tr>
                <tr>
                  <td>Typisk mat og naturlig finish</td>
                  <td>Findes i flere glansgrader</td>
                </tr>
                <tr>
                  <td>Kræver løbende pleje med olie</td>
                  <td>Kræver normalt mindre løbende behandling</td>
                </tr>
                <tr>
                  <td>Mindre slidte områder kan ofte genopfriskes lokalt</td>
                  <td>Større skader kan kræve en ny samlet behandling</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.comparisonNote}>
            <strong>Hvilken behandling passer bedst?</strong>
            <p>
              Der er ikke én behandling, der passer til alle gulve.
              Det bedste valg afhænger af rummets anvendelse, belastningen
              på gulvet og dine ønsker til udseende og vedligeholdelse.
            </p>
          </div>
        </div>
      </section>

      {/* MAINTENANCE */}
      <section className={styles.maintenance}>
        <div className={styles.container}>
          <div className={styles.maintenanceGrid}>
            <div className={styles.maintenanceText}>
              <span className={styles.eyebrow}>Pleje og vedligeholdelse</span>
              <h2>Vedligeholdelse af olierede trægulve</h2>
              <p>
                Et olieret trægulv kræver den rette pleje for at bevare
                sit udseende og sin beskyttende overflade. Regelmæssig
                og korrekt vedligeholdelse er afgørende for, hvor godt
                gulvet holder sig over tid.
              </p>
              <p>
                Brug rengøringsprodukter, der er beregnet til olierede
                trægulve. Almindelige rengøringsmidler kan være for
                kraftige og påvirke den beskyttende olie.
              </p>
              <div className={styles.maintenanceWarning}>
                <strong>Undgå for meget vand</strong>
                <p>
                  Træ reagerer på fugt. Brug en hårdt opvredet moppe,
                  og sørg for, at der ikke efterlades vand på overfladen.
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

      {/* WHEN TO REOIL */}
      <section className={styles.whenToTreat}>
        <div className={styles.container}>
          <div className={styles.whenGrid}>
            <div className={styles.whenImage}>
              <Image
                src="/images/olie-vedligeholdelse.jpg"
                alt="Vedligeholdelse af olieret trægulv"
                fill
                sizes="(max-width: 760px) 100vw, 45vw"
              />
            </div>
            <div className={styles.whenText}>
              <span className={styles.eyebrow}>Tegn på slitage</span>
              <h2>Hvornår har gulvet brug for ny oliebehandling?</h2>
              <p>
                Et olieret gulv viser ofte selv, når det trænger til
                vedligeholdelse. Overfladen kan miste sin dybde og
                fremstå tør, mat eller mere modtagelig over for snavs.
              </p>
              <ul>
                {warningSigns.map((sign) => (
                  <li key={sign}>
                    <span>↗</span>
                    {sign}
                  </li>
                ))}
              </ul>
              <p>
                Det er ikke altid nødvendigt at slibe hele gulvet igen.
                Afhængigt af overfladens tilstand kan en grundig rengøring
                og genopfriskning med den korrekte olie være tilstrækkelig.
              </p>
              <p>
                Ved dybe ridser, kraftige misfarvninger eller en nedbrudt
                overflade kan en ny gulvafslibning og efterfølgende
                oliebehandling være den bedste løsning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className={styles.price}>
        <div className={styles.container}>
          <div className={styles.priceGrid}>
            <div className={styles.priceText}>
              <span className={styles.eyebrow}>Pris og muligheder</span>
              <h2>Hvad koster oliebehandling af trægulve?</h2>
              <p>
                Prisen afhænger af flere forhold, og derfor kan der ikke
                gives én fast pris, som passer til alle gulve.
              </p>
              <p>
                Den mest hensigtsmæssige løsning tager udgangspunkt i
                gulvets faktiske tilstand og den behandling, der passer
                til både materialet og dine forventninger.
              </p>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et tilbud på oliebehandling
              </Link>
            </div>

            <div className={styles.priceFactors}>
              {[
                {
                  title: "Gulvareal",
                  text: "Antallet af kvadratmeter har betydning for arbejdets omfang og materialeforbruget.",
                },
                {
                  title: "Gulvets tilstand",
                  text: "Ridser, misfarvninger og gammel behandling kan kræve ekstra forberedelse.",
                },
                {
                  title: "Behov for afslibning",
                  text: "Hvis den eksisterende overflade skal fjernes, påvirker det arbejdsprocessen.",
                },
                {
                  title: "Valg af olie",
                  text: "Olietyper og pigmenteringer kan have forskellig pris og påføringsmetode.",
                },
                {
                  title: "Træsort",
                  text: "Træets egenskaber og sugeevne kan påvirke materialeforbrug og behandling.",
                },
              ].map((factor, index) => (
                <article className={styles.priceFactor} key={factor.title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{factor.title}</h3>
                    <p>{factor.text}</p>
                  </div>
                </article>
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
              <h2>Ofte stillede spørgsmål om oliebehandling</h2>
              <p>
                Her finder du svar på de mest almindelige spørgsmål
                om oliebehandlede trægulve.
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
                      {String(index + 1).padStart(2, "0")}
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

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <Image
          src="/images/oliebehandling-cta.jpg"
          alt="Eksklusivt olieret trægulv i en lys bolig"
          fill
          sizes="100vw"
          className={styles.finalCtaImage}
        />
        <div className={styles.finalCtaOverlay} />

        <div className={styles.container}>
          <div className={styles.finalCtaContent}>
            <span className={styles.eyebrow}>Lad os hjælpe dig</span>
            <h2>
              Giv dit trægulv naturlig glød og den rette beskyttelse
            </h2>
            <p>
              Kontakt os for at høre mere om oliebehandling og få vurderet,
              hvilken løsning der passer bedst til dit gulv.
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
