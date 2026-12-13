import Image from "next/image";
import Link from "next/link";
import styles from "./Erhvervspartner.module.scss";

const services = [
  "Gulvafslibning og renovering af trægulve",
  "Gulvafhøvling af slidte og beskadigede gulve",
  "Let gulvafslibning og opfriskning af gulve",
  "Efterbehandling af trægulve",
  "Malerarbejde og indvendig vedligeholdelse",
  "Renoveringsopgaver i erhvervs- og udlejningsejendomme",
  "Klargøring af lokaler før indflytning eller overdragelse",
];

const partners = [
  {
    number: "01",
    title: "Entreprenører og byggefirmaer",
    description:
      "Vi kan indgå som samarbejdspartner på renoverings- og byggeprojekter, hvor der er behov for professionelt gulvarbejde og relaterede opgaver.",
  },
  {
    number: "02",
    title: "Ejendomsadministratorer og boligudlejere",
    description:
      "Velholdte gulve og overflader har stor betydning for ejendommens samlede stand. Vi kan hjælpe med renovering og klargøring af boliger mellem lejere og i forbindelse med løbende vedligeholdelse.",
  },
  {
    number: "03",
    title: "Håndværkere og andre faggrupper",
    description:
      "Vi er åbne for samarbejde med andre håndværkere og virksomheder, der ønsker en professionel partner til opgaver inden for vores arbejdsområder.",
  },
  {
    number: "04",
    title: "Virksomheder med erhvervslokaler",
    description:
      "Kontorer, butikker og andre erhvervslokaler har behov for løbende vedligeholdelse og opfriskning. Vi hjælper med løsninger, der tager hensyn til lokalernes anvendelse og virksomhedens behov.",
  },
];

const values = [
  {
    number: "01",
    title: "Kvalitet i arbejdet",
    description:
      "Vi fokuserer på grundig udførelse og et flot, gennemført resultat.",
  },
  {
    number: "02",
    title: "Tydelig kommunikation",
    description:
      "En god dialog er afgørende for et effektivt samarbejde.",
  },
  {
    number: "03",
    title: "Fleksible løsninger",
    description:
      "Opgaver tilpasses projektets behov og omfang.",
  },
  {
    number: "04",
    title: "Planlægning",
    description:
      "Arbejdet koordineres med fokus på projektets tidsplan.",
  },
  {
    number: "05",
    title: "Professionel tilgang",
    description:
      "Vi prioriterer ordentlighed og klare aftaler gennem hele samarbejdet.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Effektiv koordinering",
    description:
      "En fast partner kan gøre det lettere at koordinere tilbagevendende opgaver og holde overblik over projekterne.",
  },
  {
    number: "02",
    title: "Kendskab til dine behov",
    description:
      "Et løbende samarbejde giver bedre kendskab til dine forventninger og arbejdsprocesser.",
  },
  {
    number: "03",
    title: "Ensartet kvalitet",
    description:
      "En fast tilgang til kvalitet og udførelse skaber bedre sammenhæng på tværs af opgaver.",
  },
  {
    number: "04",
    title: "Fast kontakt",
    description:
      "Du får en samarbejdspartner, du kan tage kontakt til, når nye projekter opstår.",
  },
  {
    number: "05",
    title: "Samarbejde på tværs",
    description:
      "Der er mulighed for at planlægge opgaver på tværs af flere ejendomme eller erhvervslokaler.",
  },
];

const projectTypes = [
  "Enkeltstående gulvopgaver",
  "Renovering af flere lokaler",
  "Klargøring af boliger mellem lejere",
  "Vedligeholdelse af erhvervsejendomme",
  "Løbende opgaver på tværs af ejendomme",
  "Samarbejde om større bygge- og renoveringsprojekter",
];

export default function ErhvervspartnerPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/about-detail.jpg"
            alt="Professionelt håndværk og erhvervssamarbejde"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            BM GULVSERVICE · ERHVERV
          </span>

          <h1>
            Din professionelle
            <span> erhvervspartner</span>
          </h1>

          <p>
            En pålidelig samarbejdspartner til gulvarbejde,
            renovering og vedligeholdelse. Vi samarbejder med
            virksomheder og professionelle aktører med fokus
            på kvalitet, fleksibilitet og klare aftaler.
          </p>

          <div className={styles.heroActions}>
            <Link href="/kontakt" className={styles.primaryButton}>
              Kontakt os om samarbejde
              <span>↗</span>
            </Link>

            <a href="#samarbejde" className={styles.secondaryButton}>
              Læs om samarbejdet
            </a>
          </div>

          <div className={styles.heroTrust}>
            <span>✓ Professionel tilgang</span>
            <span>✓ Fleksible løsninger</span>
            <span>✓ Fokus på kvalitet</span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={styles.introLabel}>
          <span className={styles.eyebrow}>ERHVERVSPARTNER</span>
          <span className={styles.introLine} />
          <span className={styles.introSmall}>
            SAMARBEJDE MED TILLID
          </span>
        </div>

        <div className={styles.introContent}>
          <h2>
            En samarbejdspartner,
            <span> du kan regne med</span>
          </h2>

          <p>
            Når du driver en virksomhed, er det vigtigt at have
            samarbejdspartnere, du kan regne med. En professionel
            samarbejdspartner skal forstå dine behov, overholde
            aftaler og levere et resultat, der lever op til
            forventningerne.
          </p>

          <p>
            Vi tilbyder professionelt samarbejde med virksomheder,
            håndværkere, entreprenører og andre erhvervskunder,
            der har brug for en fleksibel og kvalitetsbevidst
            partner til gulvarbejde, renovering og vedligeholdelse.
          </p>

          <p>
            Uanset om du har brug for hjælp til en enkelt opgave
            eller søger en fast samarbejdspartner til løbende
            projekter, tager vi udgangspunkt i dine behov og
            projektets krav.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.services} id="samarbejde">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>VORES YDELSER</span>

          <h2>
            En fleksibel partner
            <span> til erhvervslivet</span>
          </h2>

          <p>
            Erhvervsprojekter stiller ofte særlige krav til
            planlægning, koordinering og udførelse. Vi tilpasser
            vores arbejde efter projektets karakter og de krav,
            der følger med.
          </p>
        </div>

        <div className={styles.servicesLayout}>
          <div className={styles.servicesText}>
            <h3>Hvad kan vi hjælpe med?</h3>

            <p>
              Vi lægger vægt på en professionel tilgang, tydelig
              kommunikation og løsninger, der fungerer i praksis.
            </p>

            <p>
              Arbejdet skal passe ind i den samlede tidsplan,
              og kvaliteten skal være ensartet fra projekt til projekt.
            </p>

            <Link href="/kontakt" className={styles.textLink}>
              Drøft en opgave med os
              <span>↗</span>
            </Link>
          </div>

          <div className={styles.serviceList}>
            {services.map((service, index) => (
              <div className={styles.serviceItem} key={service}>
                <span className={styles.serviceNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className={styles.serviceName}>{service}</span>

                <span className={styles.serviceArrow}>↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER TYPES */}
      <section className={styles.partners}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>HVEM SAMARBEJDER VI MED?</span>

          <h2>
            Samarbejde med
            <span> professionelle aktører</span>
          </h2>

          <p>
            Vi samarbejder gerne med forskellige typer erhvervskunder,
            der har behov for professionel hjælp til gulve og
            indvendige overflader.
          </p>
        </div>

        <div className={styles.partnerGrid}>
          {partners.map((partner) => (
            <article className={styles.partnerCard} key={partner.number}>
              <span className={styles.partnerNumber}>
                {partner.number}
              </span>

              <span className={styles.partnerIcon}>✦</span>

              <h3>{partner.title}</h3>

              <p>{partner.description}</p>

              <span className={styles.partnerLine} />
            </article>
          ))}
        </div>
      </section>

      {/* QUALITY AND PLANNING */}
      <section className={styles.quality}>
        <div className={styles.qualityVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Professionelt håndværk med fokus på kvalitet"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />

          <div className={styles.visualBadge}>
            <strong>BM</strong>
            <span>Professionelt samarbejde</span>
          </div>
        </div>

        <div className={styles.qualityContent}>
          <span className={styles.eyebrow}>
            KVALITET OG PLANLÆGNING
          </span>

          <h2>
            Et godt samarbejde
            <span> kræver mere end håndværk</span>
          </h2>

          <p>
            Et godt erhvervssamarbejde handler om mere end selve
            håndværket. Det kræver forståelse for projektets samlede
            rammer, effektiv koordinering og en fælles forventning
            til det færdige resultat.
          </p>

          <div className={styles.valuesList}>
            {values.map((value) => (
              <article className={styles.valueItem} key={value.number}>
                <span className={styles.valueNumber}>
                  {value.number}
                </span>

                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className={styles.projects}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>SMÅ OG STORE PROJEKTER</span>

          <h2>
            En partner til
            <span> forskellige projektbehov</span>
          </h2>

          <p>
            Behovet for professionel hjælp kan variere fra virksomhed
            til virksomhed. Vi tager udgangspunkt i opgavens konkrete
            behov og finder en løsning, der passer til rammerne.
          </p>
        </div>

        <div className={styles.projectContent}>
          <div className={styles.projectText}>
            <h3>Fra enkelte opgaver til løbende samarbejde</h3>

            <p>
              Nogle projekter kræver behandling af enkelte
              gulvarealer, mens andre omfatter større renoveringsopgaver
              på tværs af flere lokaler eller ejendomme.
            </p>

            <p>
              Vi er interesserede i både enkeltstående opgaver og
              muligheden for et længerevarende samarbejde.
            </p>

            <p>
              Uanset projektets størrelse tager vi udgangspunkt
              i opgavens konkrete behov og finder en løsning,
              der passer til rammerne.
            </p>
          </div>

          <div className={styles.projectList}>
            <h3>Eksempler på opgaver</h3>

            {projectTypes.map((project, index) => (
              <div className={styles.projectItem} key={project}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{project}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className={styles.benefits}>
        <div className={styles.benefitsContent}>
          <span className={styles.eyebrow}>
            FAST ERHVERVSSAMARBEJDE
          </span>

          <h2>
            Fordele ved en
            <span> fast samarbejdspartner</span>
          </h2>

          <p className={styles.benefitsIntro}>
            Når du samarbejder med en fast partner, kan det skabe
            bedre sammenhæng i dine projekter og gøre planlægningen
            lettere.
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

        <div className={styles.benefitsVisual}>
          <Image
            src="/images/about-detail.jpg"
            alt="Samarbejde og professionelt håndværk"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />

          <div className={styles.visualBadge}>
            <strong>FAST</strong>
            <span>En partner til dine projekter</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>LAD OS TALE SAMMEN</span>

          <h2>
            Lad os tage en dialog
            <span> om et samarbejde</span>
          </h2>

          <p>
            Leder du efter en professionel samarbejdspartner til
            gulvarbejde, renovering eller vedligeholdelse?
          </p>

          <p>
            Vi hører gerne mere om din virksomhed, dine projekter
            og de opgaver, du har brug for hjælp til. Sammen kan
            vi afklare mulighederne og finde en løsning, der passer
            til dit behov.
          </p>

          <Link href="/kontakt" className={styles.ctaButton}>
            Kontakt os om erhvervssamarbejde
            <span>↗</span>
          </Link>

          <strong>
            Vi ser frem til at blive din professionelle samarbejdspartner.
          </strong>
        </div>
      </section>
    </main>
  );
}