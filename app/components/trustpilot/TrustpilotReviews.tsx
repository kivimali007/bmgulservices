
import styles from "./TrustpilotReviews.module.scss";

const TRUSTPILOT_URL =
  "https://www.trustpilot.com/review/bmgulvservice.dk";

export default function TrustpilotReviews() {
  return (
    <section className={styles.section}>
      <a
        href={TRUSTPILOT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.card}
        aria-label="BM Gulvservice anmeldelser på Trustpilot"
      >
        {/* COMPANY */}
        <div className={styles.identity}>
          <span className={styles.company}>
            BM Gulvservice
          </span>

          <span className={styles.subtitle}>
            Anmeldelser fra vores kunder
          </span>
        </div>

        {/* RATING */}
        <div className={styles.score}>
          <div className={styles.ratingRow}>
            <span className={styles.rating}>4.9</span>
            <span className={styles.outOf}>/ 5</span>
          </div>

          <span className={styles.count}>
            Baseret på 263 anmeldelser
          </span>

          <div className={styles.stars}>
            <img
              src="https://cdn.trustpilot.net/brand-assets/4.1.0/stars/stars-5.svg"
              alt="5 ud af 5 Trustpilot stjerner"
            />
          </div>
        </div>

        {/* TRUSTPILOT */}
        <div className={styles.trust}>
          <div className={styles.trustpilotBrand}>
            <svg
              viewBox="0 0 24 24"
              className={styles.logo}
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M12 1.5 14.5 9h8l-6.5 4.8 2.5 7.7-6.5-4.8-6.5 4.8 2.5-7.7L1.5 9h8z"
              />
            </svg>

            <span>Trustpilot</span>
          </div>

          <span className={styles.trustScore}>
            TrustScore <strong>5 ud af 5</strong>
          </span>

          <span className={styles.visit}>
            Læs alle anmeldelser
            <span className={styles.arrow}>↗</span>
          </span>
        </div>
      </a>
    </section>
  );
}
