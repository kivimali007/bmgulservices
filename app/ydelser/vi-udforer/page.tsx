import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Phone, Sparkles } from "lucide-react";
import styles from "../../omrader/Omrader.module.scss";

export const metadata: Metadata = {
  title: "Vi udfører | BM Gulvservice",
  description:
    "Se hvad BM Gulvservice udfører: afslibning og afhøvling, slibning, letslibning, malerarbejde og samarbejde med erhvervspartnere.",
};

const items = [
  {
    label: "Afslibning / Afhøvling",
    href: "/ydelser/vi-udforer/afslibning-afhoevling",
    description: "Dybe skader og ujævne gulve",
  },
  {
    label: "Slibning",
    href: "/ydelser/vi-udforer/slibning",
    description: "Professionel gulvafslibning",
  },
  {
    label: "Letslibning",
    href: "/ydelser/vi-udforer/letslibning",
    description: "Skånsom fornyelse af trægulve",
  },
  {
    label: "Malerarbejde",
    href: "/ydelser/vi-udforer/malerarbejde",
    description: "Vægge, lofter og træværk",
  },
  {
    label: "Erhvervspartner",
    href: "/ydelser/vi-udforer/erhvervspartner",
    description: "Samarbejde med erhverv",
  },
];

export default function ViUdforerPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />

        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <span />
              BM GULVSERVICE
            </span>

            <h1>
              Vi
              <br />
              <span>udfører</span>
            </h1>

            <p>Fra skånsom letslibning til grundig afhøvling og malerarbejde. Vi giver dine gulve og rum nyt liv med solidt håndværk til både private og erhverv.</p>

            <div className={styles.breadcrumb}>
              <Link href="/">Forside</Link>
              <span>/</span>
              <Link href="/ydelser">Ydelser</Link>
              <span>/</span>
              <span>Vi udfører</span>
            </div>

            <div className={styles.heroActions}>
              <Link href="/kontakt" className={styles.primaryButton}>
                Få et gratis tilbud
                <ArrowUpRight size={19} />
              </Link>

              <a href="tel:+4552659452" className={styles.phoneLink}>
                <Phone size={18} />
                52 65 94 52
              </a>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroVisualInner}>
              <Sparkles size={42} strokeWidth={1.4} />

              <span className={styles.visualLabel}>VI UDFØRER</span>

              <strong>Håndværk</strong>

              <span className={styles.visualDescription}>
                Slibning, afhøvling og malerarbejde
              </span>

              <div className={styles.visualDivider} />

              <div className={styles.visualBottom}>
                <span>PRIVATE & ERHVERV</span>
                <CheckCircle2 size={20} />
              </div>
            </div>

            <div className={styles.floatingBadge}>
              <CheckCircle2 size={18} />
              <span>Kvalitet i hver detalje</span>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className={styles.areas}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>VORES OPGAVER</span>

          <h2>
            Vælg den <span>rette opgave</span>
          </h2>

          <p>Læs mere om de enkelte opgaver, eller kontakt os for rådgivning om dit projekt.</p>
        </div>

        <div className={styles.areasLayout}>
          <div className={styles.areasGrid}>
            {items.map((item, index) => (
              <Link href={item.href} className={styles.areaCard} key={item.href}>
                <div className={styles.areaIcon}>
                  <CheckCircle2 size={20} />
                </div>

                <div className={styles.areaInfo}>
                  <span className={styles.areaNumber}>
                    {(index + 1).toString().padStart(2, "0")}
                  </span>

                  <h3>{item.label}</h3>

                  <span className={styles.areaDescription}>
                    {item.description}
                  </span>
                </div>

                <ArrowUpRight size={19} className={styles.areaArrow} />
              </Link>
            ))}
          </div>

          <aside className={styles.areasSidebar}>
            <div className={styles.sidebarTop}>
              <span className={styles.eyebrow}>ER DU I TVIVL?</span>

              <h3>
                Hvilken opgave
                <span> passer til dig?</span>
              </h3>

              <p>Er du usikker på, om dit gulv skal slibes, afhøvles eller blot opfriskes? Kontakt os, så hjælper vi dig med at finde den bedste løsning.</p>
            </div>

            <div className={styles.sidebarDivider} />

            <div className={styles.sidebarContact}>
              <span className={styles.sidebarContactIcon}>
                <Phone size={20} />
              </span>

              <div>
                <small>RING TIL OS</small>
                <a href="tel:+4552659452">+45 52 65 94 52</a>
              </div>
            </div>

            <Link href="/kontakt" className={styles.sidebarButton}>
              Kontakt os
              <ArrowUpRight size={18} />
            </Link>
          </aside>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>VI ER KLAR TIL AT HJÆLPE</span>

          <h2>
            Skal vi hjælpe dig
            <span> med dit næste projekt?</span>
          </h2>

          <p>
            Kontakt BM Gulvservice i dag. Vi tager gerne en uforpligtende
            snak om dine ønsker og behov.
          </p>

          <Link href="/kontakt" className={styles.ctaButton}>
            Få et gratis tilbud
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
