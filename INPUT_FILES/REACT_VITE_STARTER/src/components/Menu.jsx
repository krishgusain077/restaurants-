import menuItems from '../data/menuItems.json';
import styles from './Menu.module.css';

export default function Menu() {
  return (
    <section id="menu" className={styles.menu} aria-labelledby="menu-heading">
      <div className={styles.menu__inner}>
        <p className={styles.menu__eyebrow}>THE APEX FAVOURITES</p>
        <h2 id="menu-heading" className={styles.menu__title}>
          Made to savour
        </h2>

        <div className={styles.menu__grid}>
          {menuItems.map((item) => (
            <article key={item.id} className={styles.menu__card}>
              <div className={styles.menu__media}>
                <img
                  src={item.image}
                  alt={item.alt}
                  width={900}
                  height={660}
                  loading="lazy"
                  decoding="async"
                  className={styles.menu__image}
                />
              </div>
              <div className={styles.menu__body}>
                <h3 className={styles.menu__cardTitle}>{item.name}</h3>
                <p className={styles.menu__description}>{item.description}</p>
                <p className={styles.menu__price}>
                  From ₹{item.price_from_inr}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
