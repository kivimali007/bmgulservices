
import Image from "next/image";
import Link from "next/link";
import styles from "./MalingAfTraegulv.module.scss";

const benefits = [
  {
    number: "01",
    title: "Skab et helt nyt udtryk",
    text: "Ændr gulvets farve og skab en ny stemning i rummet med lyse, mørke eller neutrale nuancer.",
  },
  {
    number: "02",
    title: "Giv gamle gulve nyt liv",
    text: "Et eksisterende trægulv kan i mange tilfælde fornyes med maling i stedet for at blive udskiftet.",
  },
  {
    number: "03",
    title: "Ensartet overflade",
    text: "Gulvmaling gør træets naturlige farveforskelle og variationer mindre fremtrædende.",
  },
  {
    number: "04",
    title: "Mange farvemuligheder",
    text: "Vælg mellem hvide, grå, mørke eller varme neutrale farver, der passer til din bolig.",
  },
  {
    number: "05",
    title: "Tilpas boligens stil",
    text: "Skab et gulv, der passer til vægge, møbler, døre og boligens øvrige materialer.",
  },
];

const floorTypes = [
  {
    title: "Massive trægulve",
    text: "Massive gulve kan ofte forberedes til maling, hvis træet er sundt og egnet til behandlingen.",
  },
  {
    title: "Plankegulve",
    text: "Maling kan give brede planker et mere ensartet og moderne udtryk.",
  },
  {
    title: "Parketgulve",
    text: "Parket kan males, hvis overfladen kan klargøres korrekt, og gulvets konstruktion er egnet.",
  },
  {
    title: "Ældre trægulve",
    text: "Gamle gulve kan få et nyt visuelt udtryk, hvis de ikke har alvorlige konstruktionsmæssige skader.",
  },
  {
    title: "Tidligere behandlede gulve",
    text: "Gulve med gammel lak, maling eller andre behandlinger kræver en særlig vurdering af vedhæftningen.",
  },
];

const colors = [
  {
    title: "Hvid maling",
    text: "Et hvidt eller meget lyst gulv giver rummet et rent, enkelt og luftigt udtryk. Det passer godt til lyse overflader og minimalistisk indretning.",
    image: "/images/maling-hvid.jpg",
  },
  {
    title: "Grå maling",
    text: "Grå nuancer skaber et roligt og moderne udtryk. Afhængigt af farvens tone kan resultatet være diskret og elegant eller mere markant.",
    image: "/images/maling-graa.jpg",
  },
  {
    title: "Sort og mørke farver",
    text: "Mørke gulve skaber kontrast og tilfører rummet karakter. De kan være særligt flotte sammen med lyse vægge og naturlige materialer.",
    image: "/images/maling-moerk.jpg",
  },
  {
    title: "Beige og neutrale farver",
    text: "Varme, neutrale farver skaber en harmonisk overgang mellem gulv, vægge og møbler uden at dominere indretningen.",
    image: "/images/maling-beige.jpg",
  },
];

const process = [
  {
    number: "01",
    title: "Gennemgang af gulvet",
    text: "Vi vurderer gulvets materiale, overflade og tidligere behandling. Ridser, løse områder, misfarvninger og eventuelle skader undersøges, så gulvet kan klargøres korrekt.",
  },
  {
    number: "02",
    title: "Rengøring og affedtning",
    text: "Gulvet skal være rent og fri for støv, fedt, snavs, voks og rester fra plejeprodukter. Grundig rengøring er vigtig for malingens vedhæftning.",
  },
  {
    number: "03",
    title: "Slibning og klargøring",
    text: "Afhængigt af den eksisterende behandling kan det være nødvendigt at slibe overfladen. Det hjælper med at skabe et egnet underlag til den efterfølgende behandling.",
  },
  {
    number: "04",
    title: "Grundbehandling",
    text: "På nogle gulve er det nødvendigt at anvende en passende grunder. Valget afhænger blandt andet af træsorten, den tidligere behandling og malingens anvisninger.",
  },
  {
    number: "05",
    title: "Påføring af gulvmaling",
    text: "Når gulvet er forberedt, påføres den valgte gulvmaling efter produktets anvisninger. Det er vigtigt med en jævn fordeling og korrekt lagtykkelse.",
  },
  {
    number: "06",
    title: "Tørring og hærdning",
    text: "Malingen skal have tilstrækkelig tid til at tørre og hærde. Gulvet bør først belastes normalt, når produktets anvisninger tillader det.",
  },
];

const paintRequirements = [
  {
    title: "Vedhæftning",
    text: "Malingen skal være egnet til det aktuelle underlag og den tidligere behandling.",
  },
  {
    title: "Slidstyrke",
    text: "Overfladen skal kunne modstå den daglige belastning, som gulvet udsættes for.",
  },
  {
    title: "Rengøring",
    text: "Vælg en maling, der tåler den rengøring, gulvet kræver.",
  },
  {
    title: "Finish",
    text: "Overvej, om du ønsker en mat, halvmat eller mere blank overflade.",
  },
  {
    title: "Farve og dækkeevne",
    text: "Den valgte maling skal give det ønskede visuelle resultat og den nødvendige dækning.",
  },
  {
    title: "Tørre- og hærdetid",
    text: "Følg altid produktets anvisninger for, hvornår gulvet må tages i brug.",
  },
];

const maintenance = [
  {
    title: "Regelmæssig rengøring",
    text: "Fjern støv og løst snavs med støvsuger eller en blød kost. Sandkorn og små partikler kan virke slibende på overfladen.",
  },
  {
    title: "Egnede rengøringsprodukter",
    text: "Anvend rengøringsmidler, der er godkendt til den valgte gulvmaling. Undgå aggressive produkter, som kan påvirke overfladen.",
  },
  {
    title: "Undgå unødvendig fugt",
    text: "Brug en godt opvredet moppe, og undgå at efterlade vand på gulvet. Træ kan reagere på fugt.",
  },
  {
    title: "Beskyt mod ridser",
    text: "Brug filtpuder under stole og møbler, og vær opmærksom på skarpe genstande, der kan beskadige malingen.",
  },
  {
    title: "Reparer skader i tide",
    text: "Hvis malingen bliver beskadiget, bør området vurderes og repareres med et kompatibelt produkt. Farveforskelle kan forekomme.",
  },
];

const warningSigns = [
  "Malingen skaller af eller løsner sig.",
  "Overfladen har tydelige ridser og slidmærker.",
  "Farven er blevet ujævn.",
  "Træet er synligt gennem malingen på enkelte områder.",
  "Tidligere reparationer fremstår tydeligt.",
];

const priceFactors = [
  "Antal kvadratmeter og materialeforbrug.",
  "Gulvets nuværende tilstand og eventuelle skader.",
  "Omfanget af slibning, rengøring og klargøring.",
  "Valg af gulvmaling, produkttype og kvalitet.",
  "Antallet af nødvendige lag og behandlingstrin.",
];

const faqs = [
  {
    question: "Kan man male et gammelt trægulv?",
    answer:
      "Ja, mange gamle trægulve kan males, hvis træet er i tilstrækkelig god stand. Det er vigtigt at kontrollere gulvet for fugtskader, løse brædder og tidligere overfladebehandlinger, inden arbejdet begynder.",
  },
  {
    question: "Kan man male direkte oven på et lakeret trægulv?",
    answer:
      "Det afhænger af lakens tilstand og den valgte maling. Overfladen skal normalt rengøres og klargøres grundigt, og der kan være behov for slibning og en egnet grunder. Malingen skal være godkendt til det pågældende underlag.",
  },
  {
    question: "Kan man male et trægulv hvidt?",
    answer:
      "Ja, et trægulv kan males hvidt med en gulvmaling, der er egnet til formålet. Resultatet bliver mere dækkende end ved hvid olie, hvor træets naturlige struktur typisk fortsat er synlig.",
  },
  {
    question: "Er almindelig maling egnet til trægulve?",
    answer:
      "Nej, almindelig vægmaling bør ikke anvendes på gulve. Gulve kræver maling, der er udviklet til at modstå slid, gangtrafik og almindelig rengøring.",
  },
  {
    question: "Hvor mange lag maling skal et trægulv have?",
    answer:
      "Det afhænger af den valgte maling, underlaget og den ønskede dækning. Følg altid producentens anbefalinger for grunding, antal lag og tørretid.",
  },
  {
    question: "Hvor lang tid tager det at male et trægulv?",
    answer:
      "Tidsforbruget afhænger af gulvarealet, forberedelsen, antallet af lag og malingens tørre- og hærdetid. Gulvet skal være tilstrækkeligt hærdet, før det udsættes for normal belastning.",
  },
  {
    question: "Kan man male et parketgulv?",
    answer:
      "Ja, parketgulve kan i mange tilfælde males, hvis overfladen er egnet til behandlingen. Gulvets konstruktion og tidligere behandling skal dog vurderes først.",
  },
  {
    question: "Kan et malet trægulv slibes igen?",
    answer:
      "Det afhænger af gulvets konstruktion og tykkelsen på det resterende trælag. Maling skal fjernes eller håndteres korrekt, før gulvet kan få en ny behandling. Det er vigtigt at vurdere gulvet, inden man beslutter sig for en ny slibning.",
  },
];

export default function MalingAfTraegulv() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/images/maling-hero.jpg"
          alt="Malerbehandlet trægulv i en lys bolig"
          fill
          priority
          className={styles.heroImage}
          sizes="100vw"
        />
        <div className={styles.heroOverlay} />
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>GULVBEHANDLING</span>
            <h1>
              Maling af trægulv
              <span> – forny dit gulv med farve og et nyt udtryk</span>
            </h1>
            <p>
              Giv dit eksisterende trægulv et helt nyt udtryk med den rette
              gulvmaling, farve og professionelle forberedelse.
            </p>
            <div className={styles.heroActions}>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et tilbud
              </Link>
              <a href="#behandling" className={styles.secondaryButton}>
                Læs mere
              </a>
            </div>
            <div className={styles.trustRow}>
              <span>Grundig forberedelse</span>
              <span>Farver efter dit ønske</span>
              <span>Professionel behandling</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.intro} id="behandling">
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <span className={styles.eyebrowDark}>NYT LIV TIL DIT GULV</span>
              <h2>
                Forny trægulvet med <span>farve og personlighed</span>
              </h2>
              <p>
                Et trægulv behøver ikke altid bevare sit naturlige udseende.
                Med maling af trægulv kan du give gulvet et helt nyt visuelt
                udtryk, ændre rummets karakter og skabe en ensartet overflade,
                der passer til boligens indretning.
              </p>
              <p>
                Uanset om du ønsker et klassisk hvidt gulv, en elegant grå
                nuance eller en mere markant farve, giver maling mulighed for
                at forny eksisterende trægulve uden nødvendigvis at udskifte
                dem.
              </p>
              <p>
                Et flot resultat kræver dog mere end den rigtige farve.
                Træets tilstand, den eksisterende overfladebehandling og den
                grundige forberedelse har afgørende betydning for malingens
                vedhæftning og holdbarhed.
              </p>
              <p>
                Med den rette fremgangsmåde kan et ældre trægulv få et nyt liv
                og blive en naturlig del af boligens samlede udtryk.
              </p>
            </div>
            <div className={styles.introImageWrap}>
              <Image
                src="/images/maling-detail.jpg"
                alt="Nymalet trægulv med ensartet overflade"
                fill
                className={styles.coverImage}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <div className={styles.imageNote}>
                <span>Et nyt udtryk</span>
                <strong>Skabt med den rette behandling</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.benefitsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowDark}>FORDENE VED GULVMALING</span>
            <h2>Hvorfor vælge maling af trægulv?</h2>
            <p>
              Når du ønsker en tydelig forandring, giver gulvmaling mulighed
              for at skabe et helt nyt udtryk.
            </p>
          </div>
          <div className={styles.benefitGrid}>
            {benefits.map((item) => (
              <article className={styles.benefitCard} key={item.number}>
                <span className={styles.cardNumber}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.floorSection}>
        <div className={styles.container}>
          <div className={styles.splitGrid}>
            <div className={styles.floorImage}>
              <Image
                src="/images/maling-traegulv.jpg"
                alt="Trægulv klargjort til maling"
                fill
                className={styles.coverImage}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className={styles.floorContent}>
              <span className={styles.eyebrowDark}>MULIGHEDER</span>
              <h2>Hvilke trægulve kan males?</h2>
              <p>
                Mange eksisterende trægulve kan i princippet males, men det
                er vigtigt at vurdere gulvets materiale og tilstand, inden
                arbejdet påbegyndes.
              </p>
              <div className={styles.floorList}>
                {floorTypes.map((item) => (
                  <div className={styles.floorItem} key={item.title}>
                    <span className={styles.checkIcon}>✓</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className={styles.smallNote}>
                Gulve med løse brædder, omfattende fugtskader eller andre
                alvorlige problemer skal vurderes, før en behandling vælges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.colorsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowDark}>FARVER OG FINISH</span>
            <h2>Vælg den rigtige farve til dit trægulv</h2>
            <p>
              Farven påvirker både gulvets udseende og oplevelsen af hele
              rummet. Tag højde for lysindfald, størrelse og indretning.
            </p>
          </div>
          <div className={styles.colorGrid}>
            {colors.map((color) => (
              <article className={styles.colorCard} key={color.title}>
                <div className={styles.colorImage}>
                  <Image
                    src={color.image}
                    alt={color.title + " på trægulv"}
                    fill
                    className={styles.coverImage}
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />
                </div>
                <div className={styles.colorContent}>
                  <h3>{color.title}</h3>
                  <p>{color.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.centerNote}>
            Vælg altid en gulvmaling, der er udviklet til gulve. Almindelig
            vægmaling er ikke egnet til formålet.
          </p>
        </div>
      </section>

      <section className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>PROFESSIONEL UDFØRELSE</span>
            <h2>Sådan foregår maling af trægulve</h2>
            <p>
              Et holdbart resultat begynder med grundig forberedelse og en
              behandling, der passer til gulvets aktuelle tilstand.
            </p>
          </div>
          <div className={styles.processGrid}>
            {process.map((item) => (
              <article className={styles.processCard} key={item.number}>
                <span className={styles.processNumber}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.paintSection}>
        <div className={styles.container}>
          <div className={styles.paintGrid}>
            <div className={styles.paintContent}>
              <span className={styles.eyebrowDark}>DET RIGTIGE PRODUKT</span>
              <h2>Hvilken gulvmaling skal du vælge?</h2>
              <p>
                Ikke alle typer maling er beregnet til trægulve. Et gulv
                udsættes dagligt for gangtrafik, møbler, rengøring og
                mekanisk belastning. Derfor er det vigtigt at vælge et
                produkt, der er udviklet til formålet.
              </p>
              <div className={styles.requirementsGrid}>
                {paintRequirements.map((item) => (
                  <div className={styles.requirement} key={item.title}>
                    <span className={styles.requirementDot} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className={styles.smallNote}>
                Grunder og maling skal passe sammen som et samlet
                behandlingssystem. Følg altid producentens anvisninger.
              </p>
            </div>
            <div className={styles.paintImage}>
              <Image
                src="/images/maling-process.jpg"
                alt="Professionel forberedelse af trægulv til maling"
                fill
                className={styles.coverImage}
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowDark}>SAMMENLIGN BEHANDLINGER</span>
            <h2>Maling, lak eller olie – hvad er forskellen?</h2>
            <p>
              De forskellige behandlinger har forskellige formål og giver
              ikke det samme visuelle resultat.
            </p>
          </div>

          <div className={styles.comparisonGrid}>
            <article className={styles.comparisonCard}>
              <div className={styles.comparisonImage}>
                <Image
                  src="/images/maling-detail.jpg"
                  alt="Malet trægulv"
                  fill
                  className={styles.coverImage}
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
              </div>
              <div className={styles.comparisonContent}>
                <span className={styles.comparisonLabel}>FARVEÆNDRING</span>
                <h3>Maling</h3>
                <p>
                  Maling dækker i højere grad træets oprindelige farve og
                  giver mulighed for at ændre gulvets udseende markant.
                </p>
              </div>
            </article>
            <article className={styles.comparisonCard}>
              <div className={styles.comparisonImage}>
                <Image
                  src="/images/maling-lak.jpg"
                  alt="Lakeret trægulv"
                  fill
                  className={styles.coverImage}
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
              </div>
              <div className={styles.comparisonContent}>
                <span className={styles.comparisonLabel}>NATURLIGT UDSEENDE</span>
                <h3>Lak</h3>
                <p>
                  Lak danner en beskyttende film oven på overfladen og
                  bevarer træets årer og naturlige farvespil.
                </p>
              </div>
            </article>
            <article className={styles.comparisonCard}>
              <div className={styles.comparisonImage}>
                <Image
                  src="/images/maling-olie.jpg"
                  alt="Oliebehandlet trægulv"
                  fill
                  className={styles.coverImage}
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
              </div>
              <div className={styles.comparisonContent}>
                <span className={styles.comparisonLabel}>TRÆETS STRUKTUR</span>
                <h3>Olie</h3>
                <p>
                  Olie trænger ind i træets overflade og fremhæver den
                  naturlige struktur med et varmt og naturligt udtryk.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.maintenanceSection}>
        <div className={styles.container}>
          <div className={styles.splitGrid}>
            <div className={styles.maintenanceImage}>
              <Image
                src="/images/maling-vedligeholdelse.jpg"
                alt="Vedligeholdelse af malet trægulv"
                fill
                className={styles.coverImage}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className={styles.maintenanceContent}>
              <span className={styles.eyebrowDark}>PLEJE OG VEDLIGEHOLDELSE</span>
              <h2>Sådan vedligeholder du malede trægulve</h2>
              <p>
                Et malet trægulv skal vedligeholdes korrekt for at bevare
                både udseende og overflade. Plejen bør altid tilpasses den
                anvendte maling og producentens anbefalinger.
              </p>
              <div className={styles.maintenanceList}>
                {maintenance.map((item) => (
                  <div className={styles.maintenanceItem} key={item.title}>
                    <span className={styles.maintenanceLine} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.renewSection}>
        <div className={styles.container}>
          <div className={styles.renewGrid}>
            <div>
              <span className={styles.eyebrowDark}>TID TIL FORNYELSE?</span>
              <h2>Hvornår bør et malet trægulv males igen?</h2>
              <p>
                Med tiden kan et malet gulv få ridser, afskalninger eller
                områder med synligt slid. Det ses typisk først på steder,
                hvor gulvet bruges mest, eksempelvis ved indgange, spiseborde
                og gennemgangsarealer.
              </p>
              <p>
                Inden en ny maling påføres, skal den eksisterende overflade
                vurderes. Hvis malingen har dårlig vedhæftning, er det
                nødvendigt at fjerne eller behandle de berørte områder
                korrekt. Det er ikke altid tilstrækkeligt blot at male oven
                på den gamle overflade.
              </p>
            </div>
            <div className={styles.warningList}>
              <h3>Tegn på behov for ny behandling</h3>
              {warningSigns.map((sign) => (
                <div className={styles.warningItem} key={sign}>
                  <span>✓</span>
                  <p>{sign}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.priceSection}>
        <div className={styles.container}>
          <div className={styles.priceGrid}>
            <div>
              <span className={styles.eyebrow}>PRIS OG VURDERING</span>
              <h2>Hvad koster maling af trægulv?</h2>
              <p>
                Prisen på maling af trægulv afhænger af gulvets størrelse,
                tilstand og den behandling, der er nødvendig for at opnå et
                godt resultat.
              </p>
              <p>
                En grundig vurdering af gulvet er det bedste udgangspunkt
                for at finde den rigtige løsning og beregne den samlede pris.
              </p>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få en vurdering
              </Link>
            </div>
            <div className={styles.priceFactors}>
              {priceFactors.map((factor, index) => (
                <div className={styles.priceFactor} key={factor}>
                  <span>0{index + 1}</span>
                  <p>{factor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrowDark}>FAQ</span>
            <h2>Ofte stillede spørgsmål om maling af trægulv</h2>
            <p>
              Her finder du svar på nogle af de mest almindelige spørgsmål
              om maling af trægulve.
            </p>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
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
          src="/images/maling-cta.jpg"
          alt="Smukt fornyet trægulv"
          fill
          className={styles.ctaImage}
          sizes="100vw"
        />
        <div className={styles.ctaOverlay} />
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <span className={styles.eyebrow}>GIV GULVET ET NYT LIV</span>
            <h2>Giv dit trægulv et nyt udtryk med den rette behandling</h2>
            <p>
              Et malet trægulv kan ændre hele rummets udseende og give
              boligen et mere personligt præg. Med den rigtige farve, en
              egnet gulvmaling og grundig forberedelse kan et eksisterende
              trægulv få en flot og ensartet overflade.
            </p>
            <p>
              Kontakt os for at høre mere om maling af trægulve og få hjælp
              til at finde den rette løsning til dit gulv.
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
