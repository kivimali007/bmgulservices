import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./Slibning.module.scss";

export const metadata: Metadata = {
  title: "Gulvafslibning | Professionel gulvafslibning – BM Gulvservice",
  description:
    "Få professionel gulvafslibning hos BM Gulvservice. Vi fornyer slidte trægulve med professionelt udstyr, grundigt håndværk og holdbare løsninger.",
};

const benefits = [
  {
    number: "01",
    title: "Økonomisk fordel",
    description:
      "I mange tilfælde er afslibning væsentligt billigere end at købe og installere et nyt gulv.",
  },
  {
    number: "02",
    title: "Bevar det originale træ",
    description:
      "Du beholder gulvets eksisterende karakter, mønster og naturlige udtryk.",
  },
  {
    number: "03",
    title: "Fornyet udseende",
    description:
      "Ridser, misfarvninger og almindelige brugsspor kan fjernes eller reduceres betydeligt.",
  },
  {
    number: "04",
    title: "Ny overfladebehandling",
    description:
      "Du får mulighed for at vælge en ny finish, der passer til din bolig og dine ønsker.",
  },
  {
    number: "05",
    title: "Bedre beskyttelse",
    description:
      "Den rette efterbehandling beskytter træet mod dagligt slid og gør vedligeholdelsen lettere.",
  },
  {
    number: "06",
    title: "Forlænget levetid",
    description:
      "Korrekt udført afslibning og vedligeholdelse kan forlænge gulvets brugstid betydeligt.",
  },
];

const signs = [
  {
    number: "01",
    title: "Ridser og synlige brugsspor",
    description:
      "Små ridser kan med tiden samle sig og give gulvet et ujævnt og slidt udseende. Afslibning kan fjerne mange af disse overfladeskader.",
  },
  {
    number: "02",
    title: "Mat og livløs overflade",
    description:
      "Når gulvet mister sin oprindelige glans, kan det skyldes slitage på lakken eller den eksisterende overfladebehandling.",
  },
  {
    number: "03",
    title: "Misfarvninger og pletter",
    description:
      "Sollys, spildte væsker og almindelig brug kan føre til farveforskelle. Afhængigt af dybden kan afslibning reducere eller fjerne dem.",
  },
  {
    number: "04",
    title: "Afskallet eller beskadiget lak",
    description:
      "Hvis lakken begynder at skalle af, eller træet står ubeskyttet, kan gulvet have behov for afslibning og ny behandling.",
  },
  {
    number: "05",
    title: "Forskelle i farve",
    description:
      "Områder under tæpper og møbler kan have en anden farve end de dele af gulvet, der udsættes for sollys.",
  },
  {
    number: "06",
    title: "Ønske om et nyt udtryk",
    description:
      "Måske ønsker du et lysere, mere naturligt eller moderne udseende. Med afslibning og den rigtige efterbehandling kan gulvet ændres markant.",
  },
];

const process = [
  {
    number: "01",
    title: "Gennemgang og vurdering",
    description:
      "Vi undersøger træsorten, den eksisterende behandling, eventuelle skader og gulvets konstruktion for at vælge den rigtige metode.",
  },
  {
    number: "02",
    title: "Forberedelse",
    description:
      "Gulvet klargøres. Møbler og løse genstande fjernes, og vi kontrollerer gulvet for søm, skruer og andre elementer.",
  },
  {
    number: "03",
    title: "Grovslibning",
    description:
      "Den gamle overfladebehandling fjernes, og større ridser, mærker og ujævnheder bearbejdes kontrolleret.",
  },
  {
    number: "04",
    title: "Mellemslibning",
    description:
      "Finere slibemateriale fjerner de grovere slibespor og gør overfladen mere ensartet.",
  },
  {
    number: "05",
    title: "Finslibning",
    description:
      "Vi opnår en glat og ensartet overflade. Kanter, hjørner og områder omkring rør bearbejdes også.",
  },
  {
    number: "06",
    title: "Rengøring",
    description:
      "Slibestøv og rester fjernes, så gulvet er rent og korrekt forberedt til efterbehandling.",
  },
  {
    number: "07",
    title: "Efterbehandling",
    description:
      "Gulvet behandles med den ønskede finish, eksempelvis lak, olie, lud eller sæbe.",
  },
];

const treatments = [
  {
    number: "01",
    title: "Lakering",
    subtitle: "Stærk beskyttelse og nem vedligeholdelse",
    description:
      "Lak danner en beskyttende film på træets overflade, som hjælper med at modstå almindelig slitage, snavs og daglig belastning. En lakeret overflade er relativt nem at rengøre og kræver normalt mindre løbende vedligeholdelse.",
    advantages: [
      "God beskyttelse mod dagligt slid",
      "Nem rengøring og vedligeholdelse",
      "Fås i mat, silkemat og blank finish",
      "Mulighed for naturlig eller hvidpigmenteret overflade",
    ],
  },
  {
    number: "02",
    title: "Oliebehandling",
    subtitle: "Fremhæv træets naturlige skønhed",
    description:
      "Olien trænger ned i træets overflade og fremhæver åretegninger, struktur og naturlige farvenuancer. Resultatet er et levende gulv med et varmt og naturligt udtryk.",
    advantages: [
      "Fremhæver træets naturlige struktur",
      "Giver et varmt og eksklusivt udtryk",
      "Fås i forskellige nuancer",
      "Mulighed for lokal vedligeholdelse",
    ],
  },
  {
    number: "03",
    title: "Ludbehandling",
    subtitle: "Bevar træets lyse udseende",
    description:
      "Lud anvendes især på lyse træsorter som eg og fyr, hvor man ønsker at begrænse træets naturlige gulning. Behandlingen kombineres ofte med sæbe eller olie.",
    advantages: [
      "Hjælper med at bevare et lyst udseende",
      "Reducerer træets tendens til at gulne",
      "Giver et naturligt nordisk udtryk",
      "Kan kombineres med forskellige efterbehandlinger",
    ],
  },
  {
    number: "04",
    title: "Sæbebehandling",
    subtitle: "Et klassisk nordisk gulv",
    description:
      "Ved gentagen behandling opbygges en beskyttende sæbefilm på overfladen, samtidig med at træet bevarer sit naturlige og matte udseende.",
    advantages: [
      "Giver et lyst og naturligt udtryk",
      "Bevarer træets synlige struktur",
      "Skaber en blød og mat overflade",
      "Vedligeholdes med egnet gulvsæbe",
    ],
  },
];

const floorTypes = [
  {
    title: "Parketgulve",
    description:
      "Parketgulve består typisk af mindre træstave eller mønstrede træelementer. De kan ofte afslibes, hvis der er tilstrækkeligt træ tilbage over gulvets bærende konstruktion.",
  },
  {
    title: "Massive trægulve",
    description:
      "Massive trægulve består af massivt træ og er ofte velegnede til gentagen afslibning, afhængigt af bræddernes tykkelse og gulvets tilstand.",
  },
  {
    title: "Lamelparket",
    description:
      "Muligheden for afslibning afhænger af slidlagets tykkelse. Nogle lamelgulve kan afslibes flere gange, mens andre kun tåler en begrænset behandling.",
  },
  {
    title: "Fyrretræsgulve",
    description:
      "Fyrretræ er en blødere træsort, som lettere får trykmærker og ridser. Ved afslibning skal der tages særlige hensyn til træets egenskaber.",
  },
];

const pricingFactors = [
  {
    number: "01",
    title: "Gulvareal",
    description:
      "Antallet af kvadratmeter er en af de vigtigste faktorer. Større arealer kan ofte give en lavere pris pr. kvadratmeter.",
  },
  {
    number: "02",
    title: "Gulvets tilstand",
    description:
      "Et gulv med almindeligt overfladeslid kræver typisk mindre arbejde end et gulv med dybe ridser, gamle laklag eller omfattende misfarvninger.",
  },
  {
    number: "03",
    title: "Træsort og gulvtype",
    description:
      "Forskellige træsorter og gulvkonstruktioner kræver forskellige metoder og hensyn.",
  },
  {
    number: "04",
    title: "Valg af efterbehandling",
    description:
      "Lak, olie, lud og sæbe har forskellige materialeomkostninger og arbejdsgange.",
  },
  {
    number: "05",
    title: "Ekstraarbejde",
    description:
      "Reparation af gulvbrædder, behandling af trapper og slibning af kanter kan påvirke den endelige pris.",
  },
];

const faqs = [
  {
    question: "Hvor mange gange kan et trægulv slibes?",
    answer:
      "Det afhænger af gulvets konstruktion og tykkelsen på det øverste trælag. Massive trægulve kan ofte slibes flere gange, mens lamelparket har begrænsninger afhængigt af slidlagets tykkelse. Gulvet bør altid vurderes, inden arbejdet påbegyndes.",
  },
  {
    question: "Kan alle parketgulve afslibes?",
    answer:
      "Nej, ikke alle parketgulve egner sig til afslibning. Det afhænger blandt andet af trælagets tykkelse, gulvets opbygning og eventuelle tidligere behandlinger.",
  },
  {
    question: "Skal jeg vælge lak eller olie?",
    answer:
      "Lak er ofte det mest praktiske valg, hvis du ønsker en slidstærk overflade med relativt lidt vedligeholdelse. Olie er et godt alternativ, hvis du foretrækker et naturligt udtryk, hvor træets struktur fremhæves.",
  },
  {
    question: "Kan mørke trægulve blive lyse igen?",
    answer:
      "Ja, i mange tilfælde kan gulvets udtryk ændres gennem afslibning og en ny overfladebehandling. Resultatet afhænger dog af træsorten og hvor dybt den eksisterende farve eller misfarvning sidder.",
  },
  {
    question: "Hvor hurtigt kan jeg bruge gulvet efter afslibning?",
    answer:
      "Det afhænger af den valgte efterbehandling. Lak, olie og sæbe har forskellige tørre- og hærdetider. Følg altid de konkrete anvisninger, inden gulvet betrædes normalt.",
  },
  {
    question: "Skal hele boligen tømmes før gulvafslibning?",
    answer:
      "De områder, der skal afslibes, skal som udgangspunkt være ryddet for møbler og løse genstande. Det giver fri adgang til hele gulvfladen og sikrer en mere ensartet behandling.",
  },
  {
    question: "Er det nødvendigt at afhøvle gulvet før afslibning?",
    answer:
      "Nej. De fleste almindelige gulvrenoveringer kan udføres med afslibning alene. Afhøvling er kun nødvendig ved dybere skader, større ujævnheder eller belægninger, som ikke kan fjernes med almindelig slibning.",
  },
  {
    question: "Hvornår er det bedst at få slebet gulvet?",
    answer:
      "Gulvafslibning kan udføres hele året, så længe temperatur, luftfugtighed og ventilation er passende til den valgte behandling.",
  },
  {
    question: "Er det bedre at slibe gulvet eller lægge et nyt?",
    answer:
      "Hvis det eksisterende gulv er i tilstrækkelig god stand og har nok træ tilbage til afslibning, kan renovering være et økonomisk og æstetisk attraktivt alternativ til udskiftning.",
  },
];

export default function GulvafslibningPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/service-gulvafslibning.jpg"
            alt="Professionel gulvafslibning af trægulv"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            BM GULVSERVICE · PROFESSIONEL GULVBEHANDLING
          </span>

          <h1>
            Gulvafslibning –
            <span> giv dit trægulv nyt liv</span>
          </h1>

          <p>
            Forvandl slidte, matte og ridsede trægulve til en flot og
            ensartet overflade. Vi hjælper dig med professionel
            gulvafslibning og en behandling, der passer til dit gulv.
          </p>

          <div className={styles.heroActions}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Få et uforpligtende tilbud
              <span>↗</span>
            </Link>

            <a href="#fordele" className={styles.secondaryButton}>
              Læs mere
            </a>
          </div>

          <div className={styles.heroTrust}>
            <span>✓ Professionelt håndværk</span>
            <span>✓ Kvalitetsmaterialer</span>
            <span>✓ Holdbare løsninger</span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>GULVAFSLIBNING</span>
          <span className={styles.introLine} />
          <span className={styles.introSmall}>NYT LIV TIL DINE TRÆGULVE</span>
        </div>

        <div className={styles.introContent}>
          <h2>
            Giv dine gamle trægulve
            <span> nyt liv</span>
          </h2>

          <p>
            Et smukt trægulv er med til at skabe varme, karakter og
            sammenhæng i ethvert hjem. Men med tiden sætter hverdagens
            brug sine spor. Ridser, slidmærker, misfarvninger og en mat
            overflade kan få selv det flotteste trægulv til at miste sin
            oprindelige charme.
          </p>

          <p>
            Heldigvis er det ikke nødvendigt at investere i et helt nyt
            gulv, når det eksisterende træ begynder at se slidt ud. Med
            professionel gulvafslibning kan du forvandle et trist og
            medtaget gulv til en flot, ensartet overflade.
          </p>

          <p>
            Gulvafslibning handler om at behandle træet korrekt, vælge den
            rigtige slibemetode og afslutte med en overfladebehandling,
            der passer til både gulvets egenskaber og din hverdag.
          </p>

          <p>
            Vi hjælper dig med at få mest muligt ud af dit eksisterende
            trægulv – med fokus på kvalitet, præcision og et resultat,
            du kan glæde dig over hver dag.
          </p>

          <Link href="/kontakt" className={styles.textLink}>
            Indhent et uforpligtende tilbud <span>↗</span>
          </Link>
        </div>
      </section>

      {/* BENEFITS */}
      <section className={styles.benefits} id="fordele">
        <div className={styles.benefitsVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Detaljer i professionelt gulvarbejde"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />

          <div className={styles.visualBadge}>
            <strong>BM</strong>
            <span>Professionel gulvservice</span>
          </div>
        </div>

        <div className={styles.benefitsContent}>
          <span className={styles.eyebrow}>
            FORDELENE VED GULVAFSLIBNING
          </span>

          <h2>
            Hvorfor vælge
            <span> professionel afslibning?</span>
          </h2>

          <p className={styles.benefitsIntro}>
            En professionel gulvafslibning fjerner det slidte overfladelag
            og giver træet en ny, ren overflade. Det skaber grundlaget for
            en flot finish og en beskyttelse, der passer til gulvets
            fremtidige belastning.
          </p>

          <div className={styles.benefitList}>
            {benefits.map((benefit) => (
              <article className={styles.benefitItem} key={benefit.number}>
                <span className={styles.benefitNumber}>
                  {benefit.number}
                </span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNS */}
      <section className={styles.signs}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>ER DIT GULV KLAR TIL EN FORNYELSE?</span>
          <h2>
            Hvornår trænger dit gulv til
            <span> gulvafslibning?</span>
          </h2>
          <p>
            Der er flere tegn på, at dit trægulv har brug for en ny
            overflade. Her er nogle af de mest almindelige.
          </p>
        </div>

        <div className={styles.signsGrid}>
          {signs.map((sign) => (
            <article className={styles.signCard} key={sign.number}>
              <span className={styles.signNumber}>{sign.number}</span>
              <h3>{sign.title}</h3>
              <p>{sign.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.process}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>VORES ARBEJDSPROCES</span>
          <h2>
            Sådan foregår en
            <span> professionel gulvafslibning</span>
          </h2>
          <p>
            Et flot og holdbart resultat kræver grundighed i hvert trin.
            Vi arbejder struktureret fra den første vurdering til den
            afsluttende behandling.
          </p>
        </div>

        <div className={styles.processGrid}>
          {process.map((step) => (
            <article className={styles.processCard} key={step.number}>
              <span className={styles.processNumber}>{step.number}</span>
              <div className={styles.processLine} />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TREATMENTS */}
      <section className={styles.treatments}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>EFTERBEHANDLING</span>
          <h2>
            Hvilken behandling passer
            <span> bedst til dit trægulv?</span>
          </h2>
          <p>
            Det rigtige valg afhænger af gulvets træsort, dine ønsker
            til udseendet og hvor meget daglig belastning gulvet udsættes
            for.
          </p>
        </div>

        <div className={styles.treatmentGrid}>
          {treatments.map((treatment) => (
            <article className={styles.treatmentCard} key={treatment.number}>
              <span className={styles.treatmentNumber}>
                {treatment.number}
              </span>
              <h3>{treatment.title}</h3>
              <h4>{treatment.subtitle}</h4>
              <p>{treatment.description}</p>
              <ul>
                {treatment.advantages.map((advantage) => (
                  <li key={advantage}>
                    <span>✓</span>
                    {advantage}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className={styles.comparison}>
          <h3>Sammenligning af gulvbehandlinger</h3>
          <p>
            Her kan du se de vigtigste forskelle mellem de mest
            anvendte behandlinger.
          </p>

          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Behandling</th>
                  <th>Udseende</th>
                  <th>Vedligeholdelse</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Lak</td>
                  <td>Mat, silkemat eller blank</td>
                  <td>Lav</td>
                </tr>
                <tr>
                  <td>Olie</td>
                  <td>Varmt og naturligt</td>
                  <td>Regelmæssig pleje</td>
                </tr>
                <tr>
                  <td>Lud</td>
                  <td>Lyst og naturligt</td>
                  <td>Afhænger af efterbehandling</td>
                </tr>
                <tr>
                  <td>Sæbe</td>
                  <td>Mat og klassisk nordisk</td>
                  <td>Hyppigere pleje</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className={styles.comparisonNote}>
            Den bedste behandling afhænger af både udseende, træsort og
            den belastning, gulvet udsættes for.
          </p>
        </div>
      </section>

      {/* FLOOR TYPES */}
      <section className={styles.floorTypes}>
        <div className={styles.floorTypesContent}>
          <span className={styles.eyebrow}>FORSKELLIGE TRÆGULVE</span>
          <h2>
            Hvilke gulve kan
            <span> afslibes?</span>
          </h2>
          <p>
            Mange forskellige typer trægulve kan afslibes, men det
            afhænger af gulvets konstruktion og tykkelsen på det øverste
            trælag.
          </p>

          <div className={styles.floorTypeList}>
            {floorTypes.map((floor) => (
              <article key={floor.title}>
                <h3>{floor.title}</h3>
                <p>{floor.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.floorTypesImage}>
          <Image
            src="/images/service-gulvafslibning.jpg"
            alt="Trægulv efter professionel gulvafslibning"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* SANDING VS PLANING */}
      <section className={styles.difference}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>KEND FORSKELLEN</span>
          <h2>
            Gulvafslibning eller
            <span> gulvafhøvling?</span>
          </h2>
          <p>
            De to behandlinger bliver ofte forvekslet, men der er tale
            om forskellige metoder, som anvendes til forskellige behov.
          </p>
        </div>

        <div className={styles.differenceGrid}>
          <article className={styles.differenceCard}>
            <span className={styles.eyebrow}>DEN SKÅNSOMME LØSNING</span>
            <h3>Gulvafslibning</h3>
            <p>
              Ved almindelig gulvafslibning fjernes et tyndt lag af
              træets overflade ved hjælp af slibemaskiner. Metoden er
              velegnet til almindelige ridser, overfladeslid,
              misfarvninger og rester af tidligere behandlinger.
            </p>
            <strong>Typisk den rette løsning, når:</strong>
            <ul>
              <li>Gulvet har almindelige ridser og brugsspor.</li>
              <li>Lakken eller olien er slidt.</li>
              <li>Overfladen er mat eller misfarvet.</li>
              <li>Du ønsker en ny overfladebehandling.</li>
            </ul>
          </article>

          <article className={styles.differenceCard}>
            <span className={styles.eyebrow}>DEN MERE OMFATTENDE LØSNING</span>
            <h3>Gulvafhøvling</h3>
            <p>
              Gulvafhøvling fjerner et tykkere lag af træet. Den anvendes
              typisk ved dybere skader, kraftige ujævnheder eller
              genstridige belægninger, som ikke kan fjernes ved
              almindelig slibning.
            </p>
            <strong>Kan være nødvendig, når:</strong>
            <ul>
              <li>Gulvet har større niveauforskelle.</li>
              <li>Der er kraftige limrester eller gamle belægninger.</li>
              <li>Overfladen har dybere skader.</li>
              <li>Almindelig afslibning ikke er tilstrækkelig.</li>
            </ul>
          </article>
        </div>

        <p className={styles.differenceNote}>
          Afhøvling er ikke egnet til alle gulvtyper og skal altid
          vurderes individuelt. I mange tilfælde er almindelig
          gulvafslibning den mest skånsomme og økonomiske løsning.
        </p>
      </section>

      {/* PRICING */}
      <section className={styles.pricing}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>PRIS PÅ GULVARBEJDE</span>
          <h2>
            Hvad koster
            <span> gulvafslibning?</span>
          </h2>
          <p>
            Prisen afhænger af flere forhold. Derfor tager vi
            udgangspunkt i gulvets tilstand og opgavens omfang.
          </p>
        </div>

        <div className={styles.pricingGrid}>
          {pricingFactors.map((factor) => (
            <article className={styles.priceCard} key={factor.number}>
              <span className={styles.packageNumber}>{factor.number}</span>
              <h3>{factor.title}</h3>
              <p>{factor.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.offerInfo}>
          <h3>Hvad bør et tilbud på gulvafslibning indeholde?</h3>
          <p>
            Når du sammenligner tilbud, er det vigtigt ikke kun at se
            på den samlede pris. Et gennemarbejdet tilbud bør tydeligt
            beskrive:
          </p>
          <ul>
            <li>Hvor mange kvadratmeter der skal behandles.</li>
            <li>Hvilken type slibning der udføres.</li>
            <li>Om kanter og hjørner er inkluderet.</li>
            <li>Hvilken efterbehandling der anvendes.</li>
            <li>Hvor mange lag behandling der påføres.</li>
            <li>Om materialer og arbejdsløn er inkluderet.</li>
            <li>Eventuelle ekstraomkostninger og tidsplan.</li>
          </ul>
          <Link href="/kontakt" className={styles.textLink}>
            Få et individuelt tilbud <span>↗</span>
          </Link>
        </div>
      </section>

      {/* PRACTICAL INFORMATION */}
      <section className={styles.practical}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>GODT AT VIDE</span>
          <h2>
            Praktisk information om
            <span> gulvafslibning</span>
          </h2>
        </div>

        <div className={styles.practicalGrid}>
          <article>
            <span className={styles.practicalNumber}>01</span>
            <h3>Hvor lang tid tager arbejdet?</h3>
            <p>
              Tidsforbruget afhænger af gulvarealet, gulvets tilstand,
              adgangsforholdene og den valgte efterbehandling. Det er
              især vigtigt at tage højde for tørretiden mellem de
              forskellige lag.
            </p>
          </article>

          <article>
            <span className={styles.practicalNumber}>02</span>
            <h3>Er gulvafslibning støvfri?</h3>
            <p>
              Gulvafslibning kan ikke garanteres at være fuldstændig
              støvfri. Professionelle maskiner med støvopsamling
              reducerer dog mængden af støv betydeligt.
            </p>
          </article>

          <article>
            <span className={styles.practicalNumber}>03</span>
            <h3>Kan man selv slibe gulvet?</h3>
            <p>
              Det er muligt at leje maskiner, men forkert maskinføring
              eller valg af slibekorn kan give tydelige slibespor,
              ujævnheder og permanente skader.
            </p>
          </article>
        </div>
      </section>

      {/* MAINTENANCE */}
      <section className={styles.maintenance}>
        <div className={styles.maintenanceContent}>
          <span className={styles.eyebrow}>PLEJE OG VEDLIGEHOLDELSE</span>
          <h2>
            Sådan vedligeholder du
            <span> dit gulv efter afslibning</span>
          </h2>
          <p>
            Den rigtige vedligeholdelse er afgørende for, hvor længe
            resultatet holder sig flot. Forskellige overfladebehandlinger
            kræver forskellige rengøringsmetoder.
          </p>

          <div className={styles.maintenanceList}>
            <article>
              <h3>Lakerede gulve</h3>
              <ul>
                <li>Støvsug regelmæssigt med et egnet mundstykke.</li>
                <li>Brug rengøringsmiddel til lakerede trægulve.</li>
                <li>Undgå for meget vand ved gulvvask.</li>
                <li>Brug filtpuder under stole og møbler.</li>
                <li>Fjern sand og småsten, som kan ridse overfladen.</li>
              </ul>
            </article>

            <article>
              <h3>Olierede gulve</h3>
              <ul>
                <li>Brug plejeprodukter til olierede trægulve.</li>
                <li>Undgå rengøringsmidler, der kan udtørre overfladen.</li>
                <li>Genopfrisk olien efter behov.</li>
                <li>Fjern spildte væsker hurtigt.</li>
                <li>Følg producentens anbefalinger til pleje.</li>
              </ul>
            </article>

            <article>
              <h3>Sæbebehandlede gulve</h3>
              <ul>
                <li>Vask gulvet med en egnet gulvsæbe.</li>
                <li>Undgå rengøringsmidler, der opløser sæbefilmen.</li>
                <li>Brug begrænsede mængder vand.</li>
                <li>Vedligehold overfladen regelmæssigt.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2>
            Ofte stillede spørgsmål om
            <span> gulvafslibning</span>
          </h2>
          <p>
            Her finder du svar på nogle af de spørgsmål, vi ofte møder
            i forbindelse med gulvafslibning.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <details className={styles.faqItem} key={faq.question}>
              <summary>
                <span className={styles.faqNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{faq.question}</span>
                <span className={styles.faqIcon}>+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>BM GULVSERVICE</span>
          <h2>
            Klar til at give dine gulve
            <span> nyt liv?</span>
          </h2>
          <p>
            Et smukt trægulv gør en mærkbar forskel for hele boligens
            udtryk. Kontakt os og fortæl lidt om din opgave. Vi hjælper
            dig med at finde den rette løsning.
          </p>
        </div>

        <div className={styles.ctaActions}>
          <Link href="/kontakt" className={styles.ctaButton}>
            Få et uforpligtende tilbud
            <span>↗</span>
          </Link>
          <a href="tel:+4552659452" className={styles.phoneLink}>
            Ring til os: +45 52 65 94 52
          </a>
        </div>
      </section>
    </main>
  );
}