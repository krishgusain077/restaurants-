import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.hero__inner}>
        <div className={styles.hero__content}>
          <p className={styles.hero__eyebrow}>FRESH FLAVOURS. WARM WELCOME.</p>
          <h1 id="hero-heading" className={styles.hero__title}>
            Good food, great company.
          </h1>
          <p className={styles.hero__body}>
            Seasonal plates, thoughtfully prepared with bright ingredients and a
            relaxed spirit.
          </p>
          <div className={styles.hero__actions}>
            <a href="#menu" className={styles.hero__ctaPrimary}>
              Explore the Menu
            </a>
            <a href="#registration" className={styles.hero__ctaSecondary}>
              Reserve a Tasting
            </a>
          </div>
        </div>

        <div className={styles.hero__media}>
          <img
            src="/assets/hero_plate.webp"
            alt="Illustration of a plated seasonal dish on a round white plate"
            width={1100}
            height={850}
            decoding="async"
            fetchPriority="high"
            className={styles.hero__image}
          />
        </div>
      </div>
    </section>
  );
}
