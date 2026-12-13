import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Phone, Sparkles } from "lucide-react";
import styles from "../../omrader/Omrader.module.scss";

export const metadata: Metadata = {
  title: "Efterbehandling | BM Gulvservice",
  description:
    "Se BM Gulvservices efterbehandlinger af trægulve: lakbehandling, ludbehandling, sæbebehandling, oliebehandling og maling af trægulv.",
};

const items = [
  {
    label: "Lakbehandling",
    href: "/ydelser/efterbehandling/lakbehandling",
    description: "Slidstærk og nem at rengøre",
  },
  {
    label: "Ludbehandling",
    href: "/ydelser/efterbehandling/ludbehandling",
    description: "Lyst og naturligt udtryk",
  },
  {
    label: "Sæbebehandling",
    href: "/ydelser/efterbehandling/saebehandling",
    description: "Klassisk nordisk gulv",
  },
  {
    label: "Oliebehandling",
    href: "/ydelser/efterbehandling/oliebehandling",
    description: "Fremhæver træets struktur",
  },
  {
    label: "Maling af trægulv",
    href: "/ydelser/efterbehandling/maling-af-traegulv",
    description: "Et helt nyt udtryk",
  },
];

export default function EfterbehandlingPage() {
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
              Efter
              <br />
              <span>behandling</span>
            </h1>

            <p>Den rette efterbehandling beskytter dit trægulv og giver det præcis det udtryk, du ønsker. Vi hjælper dig med at vælge mellem lak, lud, sæbe, olie og maling.</p>

            <div className={styles.breadcrumb}>
              <Link href="/">Forside</Link>
              <span>/</span>
              <Link href="/ydelser">Ydelser</Link>
              <span>/</span>
              <span>Efterbehandling</span>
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

              <span className={styles.visualLabel}>EFTERBEHANDLING</span>

              <strong>Beskyttelse</strong>

              <span className={styles.visualDescription}>
                Lak, lud, sæbe, olie og maling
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
          <span className={styles.eyebrow}>VORES BEHANDLINGER</span>

          <h2>
            Vælg den <span>rette behandling</span>
          </h2>

          <p>Læs mere om de enkelte behandlinger, eller kontakt os for rådgivning om dit gulv.</p>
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
                Hvilken behandling
                <span> passer til dig?</span>
              </h3>

              <p>Er du usikker på, hvilken efterbehandling dit gulv har brug for? Kontakt os, så hjælper vi dig med at finde den bedste løsning.</p>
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
