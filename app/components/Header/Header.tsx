
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
} from "lucide-react";
import styles from "./Header.module.scss";

const services = [
  {
    label: "Vi udfører",
    href: "/ydelser/vi-udforer",
    children: [
      {
        label: "Afslibning / Afhøvling",
        href: "/ydelser/vi-udforer/afslibning-afhoevling",
      },
      {
        label: "Slibning",
        href: "/ydelser/vi-udforer/slibning",
      },
      {
        label: "Letslibning",
        href: "/ydelser/vi-udforer/letslibning",
      },
      {
        label: "Malerarbejde",
        href: "/ydelser/vi-udforer/malerarbejde",
      },
      {
        label: "Erhvervspartner",
        href: "/ydelser/vi-udforer/erhvervspartner",
      },
    ],
  },
  {
    label: "Efterbehandling",
    href: "/ydelser/efterbehandling",
    children: [
      {
        label: "Lakbehandling",
        href: "/ydelser/efterbehandling/lakbehandling",
      },
      {
        label: "Ludbehandling",
        href: "/ydelser/efterbehandling/ludbehandling",
      },
      {
        label: "Sæbebehandling",
        href: "/ydelser/efterbehandling/saebehandling",
      },
      {
        label: "Oliebehandling",
        href: "/ydelser/efterbehandling/oliebehandling",
      },
      {
        label: "Maling af trægulv",
        href: "/ydelser/efterbehandling/maling-af-traegulv",
      },
    ],
  },
];

const navigation = [
  { label: "Hjem", href: "/" },
  { label: "Vores arbejde", href: "/vores-arbejde" },
  { label: "Priser", href: "/priser" },
  { label: "Om os", href: "/om-os" },
  { label: "Områder", href: "/omrader" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeService, setActiveService] = useState<string | null>(null);

  const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setActiveService(null);
  };

  return (
    <header className={styles.header}>
      {/* TOP BAR */}
      <div className={styles.topBar}>
        <div className={styles.topBarInner}>
          <div className={styles.topBarLeft}>
            <a href="tel:+4552659452" className={styles.topBarItem}>
              <Phone size={15} />
              <span>+45 52 65 94 52</span>
            </a>

            <a
              href="mailto:info@bmgulvservice.dk"
              className={styles.topBarItem}
            >
              <Mail size={15} />
              <span>info@bmgulvservice.dk</span>
            </a>
          </div>

          <div className={styles.topBarRight}>
            <span>Professionel gulvservice</span>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className={styles.mainHeader}>
        <div className={styles.container}>
          {/* LOGO */}
          <a
            href="/"
            className={styles.logo}
            onClick={closeMobile}
            aria-label="BM Gulvservice - Forside"
          >
            <Image
              src="/logotip.png"
              alt="BM Gulvservice"
              width={460}
              height={140}
              priority
              className={styles.logoImage}
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className={styles.desktopNav}>
            <a href="/" className={styles.navLink}>
              Hjem
            </a>

            {/* YDELSER DROPDOWN */}
            <div
              className={styles.dropdown}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => {
                setServicesOpen(false);
                setActiveService(null);
              }}
            >
              <button
                type="button"
                className={`${styles.navLink} ${styles.dropdownTrigger}`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
              >
                <span>Ydelser</span>

                <ChevronDown
                  size={16}
                  className={servicesOpen ? styles.chevronOpen : ""}
                />
              </button>

              <div
                className={`${styles.dropdownMenu} ${
                  servicesOpen ? styles.dropdownMenuOpen : ""
                }`}
              >
                <div className={styles.dropdownHeader}>
                  <span>Vores ydelser</span>
                  <small>Professionelt håndværk</small>
                </div>

                {services.map((service) => (
                  <div
                    key={service.label}
                    className={styles.submenuWrapper}
                    onMouseEnter={() => setActiveService(service.label)}
                    onMouseLeave={() => setActiveService(null)}
                  >
                    <a
                      href={service.href}
                      className={`${styles.dropdownLink} ${styles.submenuTrigger}`}
                    >
                      <span>{service.label}</span>

                      <ChevronDown
                        size={16}
                        className={styles.submenuArrow}
                      />
                    </a>

                    <div
                      className={`${styles.submenu} ${
                        activeService === service.label
                          ? styles.submenuOpen
                          : ""
                      }`}
                    >
                      {service.children.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className={styles.submenuLink}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight size={15} />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* OTHER NAVIGATION */}
            {navigation.slice(1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.navLink}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a href="/kontakt" className={styles.cta}>
            <span>Få et gratis tilbud</span>
            <ArrowUpRight size={18} />
          </a>

          {/* MOBILE BUTTON */}
          <button
            type="button"
            className={styles.mobileButton}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Luk menu" : "Åbn menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`${styles.mobileMenu} ${
          mobileOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <nav className={styles.mobileNav}>
          <a href="/" onClick={closeMobile}>
            Hjem
          </a>

          {/* MOBILE SERVICES */}
          <button
            type="button"
            className={styles.mobileServicesTrigger}
            onClick={() => setServicesOpen(!servicesOpen)}
            aria-expanded={servicesOpen}
          >
            <span>Ydelser</span>

            <ChevronDown
              size={18}
              className={servicesOpen ? styles.chevronOpen : ""}
            />
          </button>

          <div
            className={`${styles.mobileServices} ${
              servicesOpen ? styles.mobileServicesOpen : ""
            }`}
          >
            {services.map((service) => (
              <div
                key={service.label}
                className={styles.mobileSubmenuGroup}
              >
                <button
                  type="button"
                  className={styles.mobileSubmenuTrigger}
                  onClick={() =>
                    setActiveService(
                      activeService === service.label
                        ? null
                        : service.label
                    )
                  }
                  aria-expanded={activeService === service.label}
                >
                  <span>{service.label}</span>

                  <ChevronDown
                    size={17}
                    className={
                      activeService === service.label
                        ? styles.chevronOpen
                        : ""
                    }
                  />
                </button>

                <div
                  className={`${styles.mobileSubmenu} ${
                    activeService === service.label
                      ? styles.mobileSubmenuOpen
                      : ""
                  }`}
                >
                  <a href={service.href} onClick={closeMobile}>
                    Alle {service.label}
                  </a>

                  {service.children.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={closeMobile}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* OTHER NAVIGATION */}
          {navigation.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMobile}
            >
              {item.label}
            </a>
          ))}

          {/* MOBILE CTA */}
          <a
            href="/kontakt"
            className={styles.mobileCta}
            onClick={closeMobile}
          >
            Få et gratis tilbud
            <ArrowUpRight size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}
