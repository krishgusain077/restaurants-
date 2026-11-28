import { useEffect, useRef, useState } from 'react';
import styles from './Header.module.css';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#top' },
  { id: 'menu', label: 'Our Menu', href: '#menu' },
  { id: 'reservation', label: 'Reservation', href: '#registration' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  function handleToggle() {
    setIsMenuOpen((prev) => !prev);
  }

  function handleLinkClick() {
    setIsMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <a
          href="#top"
          className={styles.header__brand}
          aria-label="Apex Restaurant home"
          onClick={handleLinkClick}
        >
          <img
            src="/assets/apex_logo.svg"
            alt="Apex Restaurant"
            width={172}
            height={40}
            className={styles.header__logo}
          />
        </a>

        <button
          ref={toggleBtnRef}
          type="button"
          className={styles.header__toggle}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={handleToggle}
        >
          {isMenuOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${styles.header__nav} ${
            isMenuOpen ? styles['header__nav--open'] : ''
          }`}
        >
          <ul className={styles.header__list}>
            {NAV_LINKS.map((link) => (
              <li key={link.id} className={styles.header__item}>
                <a
                  href={link.href}
                  className={styles.header__link}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#registration"
            className={styles.header__cta}
            onClick={handleLinkClick}
          >
            Reserve a Tasting
          </a>
        </nav>
      </div>
    </header>
  );
}
