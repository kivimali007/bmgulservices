
"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./HomePriceSlider.module.scss";

const prices = [
  {
    title: "Slibning af trapper",
    price: "350",
    unit: "",
    description:
      "Professionel slibning af trapper med fokus på en flot og ensartet overflade.",
    image: "/images/pris-trappe.jpg",
  },
  {
    title: "Ridsning og slibning",
    price: "4.700",
    unit: "fra 10 m²",
    description:
      "Klargøring og slibning af trægulve, så overfladen bliver jævn og klar til behandling.",
    image: "/images/pris-slibning.jpg",
  },
  {
    title: "Ren slibning",
    price: "3.700",
    unit: "fra 40 m²",
    description:
      "Professionel slibning, der giver trægulvet et nyt og flot udtryk.",
    image: "/images/pris-ren-slibning.jpg",
  },
  {
    title: "Naturlig olie",
    price: "8.400",
    unit: "fra 55 m²",
    description:
      "Oliebehandling, der fremhæver træets naturlige struktur og varme.",
    image: "/images/pris-naturlig-olie.jpg",
  },
  {
    title: "Naturlig mat",
    price: "9.100",
    unit: "fra 55 m²",
    description:
      "En smuk, naturlig mat overflade, der bevarer træets karakter.",
    image: "/images/pris-naturlig-mat.jpg",
  },
  {
    title: "Hvid lud",
    price: "10.700",
    unit: "fra 75 m²",
    description:
      "Ludbehandling, der giver gulvet et lyst og klassisk nordisk udtryk.",
    image: "/images/pris-hvid-lud.jpg",
  },
  {
    title: "Hvid mat",
    price: "5.100",
    unit: "fra 25 m²",
    description:
      "En lys og elegant mat gulvoverflade til det moderne hjem.",
    image: "/images/pris-hvid-mat.jpg",
  },
  {
    title: "Slibning af terrasse",
    price: "8.700",
    unit: "fra 55 m²",
    description:
      "Slibning af træterrasser, så træet får et friskere og flottere udtryk.",
    image: "/images/pris-terrasse.jpg",
  },
  {
    title: "Slibning af bordplade",
    price: "2.900",
    unit: "",
    description:
      "Professionel slibning af træbordplader med fokus på finish og detaljer.",
    image: "/images/pris-bordplade.jpg",
  },
];

export default function HomePriceSlider() {
  const sliderRef = useRef(null);

  const moveSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * sliderRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.intro}>
          <span className={styles.eyebrow}>
            BM GULVSERVICE · KVALITET OG ERFARING
          </span>

          <h2>
            Priser på
            <span> gulvservice</span>
          </h2>

          <p>
            Her kan du se vores vejledende priser på udvalgte
            gulvopgaver. Vi tilbyder professionel gulvservice
            med fokus på kvalitet og flotte resultater.
          </p>

          <p>
            Har du en konkret opgave? Kontakt os, så finder
            vi den rigtige løsning til dit gulv.
          </p>

          <Link href="/priser" className={styles.allPrices}>
            Se alle priser
            <span>→</span>
          </Link>

          <div className={styles.navigation}>
            <button
              type="button"
              onClick={() => moveSlider(-1)}
              aria-label="Forrige priser"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() => moveSlider(1)}
              aria-label="Næste priser"
            >
              →
            </button>
          </div>
        </div>

        <div className={styles.sliderArea}>
          <div className={styles.slider} ref={sliderRef}>
            {prices.map((item) => (
              <article className={styles.card} key={item.title}>
                <Link
                  href="/kontakt"
                  className={styles.cardImage}
                  aria-label={`Få tilbud på ${item.title}`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 600px) 85vw, (max-width: 1000px) 45vw, 25vw"
                    className={styles.image}
                  />
                </Link>

                <div className={styles.cardContent}>
                  <span className={styles.category}>
                    BM GULVSERVICE
                  </span>

                  <h3>{item.title}</h3>

                  <p className={styles.description}>
                    {item.description}
                  </p>

                  <div className={styles.price}>
                    <span>Fra</span>
                    <strong>{item.price} kr.</strong>
                  </div>

                  {item.unit && (
                    <span className={styles.unit}>
                      {item.unit}
                    </span>
                  )}

                  <Link
                    href="/kontakt"
                    className={styles.cardButton}
                  >
                    Få et uforpligtende tilbud
                    <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>

      <div className={styles.bottomNote}>
        <span>✓</span>
        Alle priser er vejledende fra-priser. Kontakt os for et
        individuelt og uforpligtende tilbud.
      </div>
    </section>
  );
}
