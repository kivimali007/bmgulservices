import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./Malerarbejde.module.scss";

export const metadata: Metadata = {
  title: "Malerarbejde | Professionelt malerarbejde – BM Gulvservice",
  description:
    "Få professionelt malerarbejde hos BM Gulvservice. Vi maler vægge, lofter, døre og træværk med fokus på grundig forberedelse og flot finish.",
};

const services = [
  "Maling af vægge og lofter",
  "Maling af døre og dørkarme",
  "Maling af fodpaneler og lister",
  "Maling af vindueskarme og indvendigt træværk",
  "Spartling og klargøring af overflader",
  "Reparation af mindre huller og revner",
  "Opfriskning af rum og boliger",
  "Maling i forbindelse med renovering og istandsættelse",
];

const preparation = [
  {
    number: "01",
    title: "Reparation af skader",
    description:
      "Huller, mindre revner og andre ujævnheder udbedres, så overfladen bliver klar til den videre behandling.",
  },
  {
    number: "02",
    title: "Spartling og slibning",
    description:
      "Vi spartler ujævnheder og sliber de behandlede områder, så underlaget får en jævn og ensartet overflade.",
  },
  {
    number: "03",
    title: "Rengøring og grunding",
    description:
      "Løse rester og støv fjernes. Hvor underlaget kræver det, anvender vi en egnet grunder før maling.",
  },
];

const process = [
  {
    number: "01",
    title: "Gennemgang af opgaven",
    description:
      "Vi tager udgangspunkt i dine ønsker og vurderer overfladernes tilstand, så opgavens omfang og behov kan afklares.",
  },
  {
    number: "02",
    title: "Klargøring og afdækning",
    description:
      "Områder, der ikke skal males, afdækkes efter behov. Overfladerne rengøres og forberedes til behandlingen.",
  },
  {
    number: "03",
    title: "Spartling og slibning",
    description:
      "Huller, revner og ujævnheder udbedres, hvor det er nødvendigt. Efterfølgende slibes overfladerne, så de bliver jævne og klar til maling.",
  },
  {
    number: "04",
    title: "Grunding",
    description:
      "Hvis underlaget kræver det, påføres en egnet grunder for at sikre en god vedhæftning og et ensartet resultat.",
  },
  {
    number: "05",
    title: "Maling",
    description:
      "Malingen påføres med de rette produkter og arbejdsmetoder, så overfladerne får en flot og ensartet finish.",
  },
  {
    number: "06",
    title: "Afsluttende kontrol",
    description:
      "Arbejdet gennemgås, og der rettes op på eventuelle detaljer, så det færdige resultat fremstår pænt og gennemført.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Et flottere hjem",
    description:
      "Friske farver og ensartede overflader giver boligen et rent, velplejet og indbydende udtryk.",
  },
  {
    number: "02",
    title: "Grundigt forarbejde",
    description:
      "Spartling, slibning og korrekt klargøring skaber et godt grundlag for et flot og ensartet malerresultat.",
  },
  {
    number: "03",
    title: "Beskyttelse af overflader",
    description:
      "Med de rette produkter kan maling beskytte udvalgte overflader og hjælpe dem med at holde sig pæne længere.",
  },
  {
    number: "04",
    title: "Finish med sans for detaljer",
    description:
      "Vi lægger vægt på pæne overgange, ensartede flader og de små detaljer, der fuldender arbejdet.",
  },
];

const priceFactors = [
  "Hvor mange kvadratmeter der skal males",
  "Overfladernes nuværende tilstand",
  "Om der er behov for spartling og slibning",
  "Antallet af lag maling",
  "Valg af maling og materialer",
  "Opgavens samlede omfang og kompleksitet",
];

const faqs = [
  {
    question: "Hvilke typer malerarbejde udfører I?",
    answer:
      "Vi hjælper blandt andet med maling af vægge, lofter, døre, dørkarme, fodpaneler, lister, vindueskarme og indvendigt træværk. Vi udfører også spartling og klargøring af overflader.",
  },
  {
    question: "Er spartling altid nødvendigt før maling?",
    answer:
      "Det afhænger af overfladens tilstand. Huller, revner og ujævnheder kan have behov for reparation og spartling, så underlaget bliver jævnt og klar til maling.",
  },
  {
    question: "Kan I male både vægge og lofter?",
    answer:
      "Ja. Vi udfører maling af både vægge og lofter og vurderer overfladernes tilstand, inden arbejdet går i gang.",
  },
  {
    question: "Maler I også døre og paneler?",
    answer:
      "Ja. Vi udfører maling af døre, dørkarme, fodpaneler, lister, vindueskarme og andet indvendigt træværk. Behandlingen tilpasses materialets tilstand og den ønskede finish.",
  },
  {
    question: "Hvad afhænger prisen på malerarbejde af?",
    answer:
      "Prisen afhænger blandt andet af arealet, overfladernes tilstand, behovet for spartling og slibning, antal lag maling samt valg af materialer.",
  },
  {
    question: "Kan malerarbejde udføres i forbindelse med renovering?",
    answer:
      "Ja. Vi kan hjælpe med malerarbejde som en selvstændig opgave eller som en del af et større renoveringsprojekt.",
  },
  {
    question: "Hjælper I med valg af farver?",
    answer:
      "Vi hjælper gerne med at finde farver og overflader, der passer til rummets funktion, lysindfald og den stil, du ønsker.",
  },
];

export default function MalerarbejdePage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/about-detail.jpg"
            alt="Professionelt håndværk og flotte overflader"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            BM GULVSERVICE · PROFESSIONELT HÅNDVÆRK
          </span>

          <h1>
            Professionelt
            <span> malerarbejde</span>
          </h1>

          <p>
            Flotte farver, ensartede overflader og skarpe detaljer.
            Vi udfører malerarbejde med fokus på grundig forberedelse,
            kvalitetsmaterialer og en flot finish.
          </p>

          <div className={styles.heroActions}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Få et gratis tilbud
              <span>↗</span>
            </Link>

            <a href="#vores-arbejde" className={styles.secondaryButton}>
              Se vores ydelser
            </a>
          </div>

          <div className={styles.heroTrust}>
            <span>✓ Grundig forberedelse</span>
            <span>✓ Kvalitetsmaterialer</span>
            <span>✓ Flot finish</span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>MALERARBEJDE</span>
          <span className={styles.introLine} />
          <span className={styles.introSmall}>
            KVALITET FRA START TIL SLUT
          </span>
        </div>

        <div className={styles.introContent}>
          <h2>
            Giv din bolig et
            <span> flottere udtryk</span>
          </h2>

          <p>
            Et flot og veludført malerarbejde kan gøre en markant
            forskel for både boligens udseende og atmosfære. Friske
            farver, ensartede overflader og skarpe detaljer skaber
            et rent og indbydende udtryk.
          </p>

          <p>
            Vi udfører professionelt malerarbejde med fokus på
            grundig forberedelse, kvalitetsmaterialer og et flot
            slutresultat. Uanset om du ønsker nymalede vægge, lofter,
            døre, paneler eller en komplet opfriskning af boligen,
            hjælper vi med at finde den rette løsning.
          </p>

          <p>
            Målet er at skabe ensartede overflader og en flot finish,
            der passer til dine ønsker og løfter helhedsindtrykket
            af din bolig.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.services} id="vores-arbejde">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>VORES YDELSER</span>

          <h2>
            Professionelt malerarbejde
            <span> til dit hjem</span>
          </h2>

          <p>
            Vi hjælper med forskellige typer maleropgaver i private
            boliger og sørger for, at arbejdet bliver udført med
            omhu fra start til slut.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <article className={styles.serviceCard} key={service}>
              <span className={styles.serviceNumber}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className={styles.serviceIcon}>✦</span>

              <h3>{service}</h3>

              <span className={styles.serviceLine} />
            </article>
          ))}
        </div>
      </section>

      {/* WALLS AND CEILINGS */}
      <section className={styles.detailSection}>
        <div className={styles.detailContent}>
          <span className={styles.eyebrow}>VÆGGE OG LOFTER</span>

          <h2>
            Maling af vægge
            <span> og lofter</span>
          </h2>

          <p>
            Vægge og lofter har stor betydning for rummets samlede
            udtryk. Med den rette farve og en professionel udførelse
            kan selv et almindeligt rum få et helt nyt udseende.
          </p>

          <p>
            Vi udfører maling af både vægge og lofter og lægger vægt
            på et jævnt resultat uden synlige ujævnheder eller
            uensartede overgange.
          </p>

          <p>
            Inden malingen påføres, vurderes overfladernes tilstand.
            Eventuelle mindre skader, huller og revner kan have behov
            for reparation og spartling, så underlaget bliver klar
            til den efterfølgende behandling.
          </p>

          <p>
            Vi hjælper også med at vælge farver og overflader, der
            passer til rummets funktion, lysindfald og ønskede stil.
          </p>
        </div>

        <div className={styles.detailVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Detaljer og finish i professionelt håndværk"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />

          <div className={styles.visualBadge}>
            <strong>FLOT</strong>
            <span>Fra forarbejde til finish</span>
          </div>
        </div>
      </section>

      {/* PREPARATION */}
      <section className={styles.preparation}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>DET GODE FORARBEJDE</span>

          <h2>
            Et flot resultat
            <span> begynder med forberedelsen</span>
          </h2>

          <p>
            Et flot malerresultat begynder med et godt forarbejde.
            Spartling, slibning og grundig klargøring giver malingen
            de bedste betingelser for en ensartet finish.
          </p>
        </div>

        <div className={styles.preparationGrid}>
          {preparation.map((item) => (
            <article className={styles.preparationCard} key={item.number}>
              <span className={styles.preparationNumber}>
                {item.number}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.preparationNote}>
          <span className={styles.noteIcon}>✓</span>
          <p>
            Grundig forberedelse giver malingen bedre betingelser
            og bidrager til et mere ensartet og holdbart resultat.
          </p>
        </div>
      </section>

      {/* WOODWORK */}
      <section className={styles.woodwork}>
        <div className={styles.woodworkVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Veludførte detaljer og overflader i boligen"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>

        <div className={styles.woodworkContent}>
          <span className={styles.eyebrow}>INDVENDIGT TRÆVÆRK</span>

          <h2>
            Maling af døre,
            <span> paneler og træværk</span>
          </h2>

          <p>
            Indvendigt træværk er ofte med til at fuldende boligens
            udtryk. Nymalede døre, karme, fodpaneler og lister kan
            give rummene et mere velplejet og gennemført udseende.
          </p>

          <p>
            Vi udfører maling af forskellige typer indvendigt
            træværk og tilpasser behandlingen efter materialets
            tilstand og den ønskede finish.
          </p>

          <p>
            Med korrekt forberedelse og egnede produkter kan slidte
            overflader få et nyt og friskt udtryk.
          </p>

          <Link href="/kontakt" className={styles.textLink}>
            Kontakt os om din opgave
            <span>↗</span>
          </Link>
        </div>
      </section>

      {/* RENOVATION */}
      <section className={styles.renovation}>
        <div className={styles.renovationContent}>
          <span className={styles.eyebrow}>MALERARBEJDE OG RENOVERING</span>

          <h2>
            Den flotte afslutning
            <span> på din renovering</span>
          </h2>

          <p>
            Skal du renovere din bolig, kan professionelt malerarbejde
            være med til at samle hele projektet og skabe en flot
            afslutning.
          </p>

          <p>
            Efter eksempelvis gulvrenovering, ombygning eller
            istandsættelse kan maling af vægge, lofter og træværk
            give boligen et sammenhængende og nyrenoveret udtryk.
          </p>

          <p>
            Vi kan hjælpe med malerarbejde som en selvstændig opgave
            eller som en del af et større renoveringsprojekt.
          </p>

          <Link href="/kontakt" className={styles.textLink}>
            Få en snak om dit projekt
            <span>↗</span>
          </Link>
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.process}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>VORES ARBEJDSPROCES</span>

          <h2>
            Sådan foregår et
            <span> professionelt malerarbejde</span>
          </h2>

          <p>
            Vi arbejder systematisk og grundigt med fokus på
            detaljerne for at sikre et flot resultat fra start
            til slut.
          </p>
        </div>

        <div className={styles.processGrid}>
          {process.map((step) => (
            <article className={styles.processCard} key={step.number}>
              <span className={styles.processNumber}>
                {step.number}
              </span>

              <div className={styles.processLine} />

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className={styles.benefits}>
        <div className={styles.benefitsVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Professionelt udført arbejde med fokus på finish"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />

          <div className={styles.visualBadge}>
            <strong>100%</strong>
            <span>Fokus på detaljerne</span>
          </div>
        </div>

        <div className={styles.benefitsContent}>
          <span className={styles.eyebrow}>
            FORDELENE VED GRUNDIGT MALERARBEJDE
          </span>

          <h2>
            Mere end bare
            <span> et nyt lag maling</span>
          </h2>

          <p className={styles.benefitsIntro}>
            Malerarbejde har både en æstetisk og en praktisk funktion.
            Korrekt udført maling kan forbedre rummets udseende,
            beskytte udvalgte overflader og gøre boligen mere indbydende.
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

      {/* PRICING */}
      <section className={styles.pricing} id="pris">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>PRIS PÅ MALERARBEJDE</span>

          <h2>
            Hvad koster
            <span> malerarbejde?</span>
          </h2>

          <p>
            Prisen afhænger af opgavens omfang, overfladernes
            tilstand og den behandling, der er behov for.
          </p>
        </div>

        <div className={styles.priceContent}>
          <div className={styles.priceText}>
            <h3>En pris tilpasset din opgave</h3>

            <p>
              Det er ikke muligt at angive én fast pris, der passer
              til alle maleropgaver. En mindre opfriskning kræver
              naturligvis en anden indsats end en komplet maling
              af en bolig.
            </p>

            <p>
              Kontakt os gerne for en vurdering af din opgave,
              så vi kan tage udgangspunkt i de konkrete forhold.
            </p>

            <Link href="/kontakt" className={styles.primaryButton}>
              Få et uforpligtende tilbud
              <span>↗</span>
            </Link>
          </div>

          <div className={styles.priceFactors}>
            <h3>Prisen afhænger blandt andet af:</h3>

            <ul>
              {priceFactors.map((factor) => (
                <li key={factor}>
                  <span>✓</span>
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className={styles.quality}>
        <div className={styles.qualityContent}>
          <span className={styles.eyebrow}>
            KVALITET OG FINISH
          </span>

          <h2>
            Det er detaljerne,
            <span> der gør forskellen</span>
          </h2>

          <p>
            Når forarbejdet er udført ordentligt, og de rette
            materialer anvendes, får du et resultat, der både
            ser godt ud og holder sig pænt i længere tid.
          </p>

          <p>
            Vi lægger vægt på hele processen – fra forberedelsen
            af underlaget til de sidste penselstrøg. Målet er
            ensartede overflader og en finish, der fuldender
            boligens udtryk.
          </p>

          <Link href="/vores-arbejde" className={styles.textLink}>
            Se vores arbejde
            <span>↗</span>
          </Link>
        </div>

        <div className={styles.qualityImage}>
          <Image
            src="/images/about-detail.jpg"
            alt="Kvalitet og finish i håndværksarbejde"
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
            Her finder du svar på nogle af de spørgsmål, der ofte
            opstår i forbindelse med malerarbejde.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <details className={styles.faqItem} key={faq.question}>
              <summary>
                <span className={styles.faqNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className={styles.faqQuestion}>
                  {faq.question}
                </span>

                <span className={styles.faqToggle}>+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>BM GULVSERVICE</span>

          <h2>
            Klar til at give din bolig
            <span> et flottere udtryk?</span>
          </h2>

          <p>
            Trænger dine vægge, lofter eller træoverflader til en
            opfriskning? Eller planlægger du en større renovering,
            hvor malerarbejde skal være en del af projektet?
          </p>

          <p>
            Vi hjælper gerne med at finde den rette løsning til
            din bolig og dine ønsker. Kontakt os i dag for at høre
            mere og få et uforpligtende tilbud.
          </p>

          <Link href="/kontakt" className={styles.ctaButton}>
            Kontakt os i dag
            <span>↗</span>
          </Link>

          <strong>
            Vi hjælper dig med at skabe flotte, velplejede overflader
            og et resultat, du kan glæde dig over.
          </strong>
        </div>
      </section>
    </main>
  );
}