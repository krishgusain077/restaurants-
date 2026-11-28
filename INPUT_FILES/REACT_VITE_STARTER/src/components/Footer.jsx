import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.footer__top}>
          <div className={styles.footer__brand}>
            <p className={styles.footer__name}>APEX RESTAURANT</p>
            <p className={styles.footer__tagline}>
              Good food, great company.
            </p>
          </div>

          <nav aria-label="Footer navigation" className={styles.footer__nav}>
            <a href="#menu" className={styles.footer__link}>
              Menu
            </a>
            <span className={styles.footer__sep} aria-hidden="true">
              ·
            </span>
            <a href="#registration" className={styles.footer__link}>
              Reservation
            </a>
            <span className={styles.footer__sep} aria-hidden="true">
              ·
            </span>
            <a
              href="mailto:hello@apexrestaurant.example"
              className={styles.footer__link}
            >
              Contact
            </a>
          </nav>
        </div>

        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            © 2026 Apex Restaurant India. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
