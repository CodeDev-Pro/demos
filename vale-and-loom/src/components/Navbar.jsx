import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { STORE_CONFIG } from '../config/store.js';
import { EDITORIAL_EASE } from '../lib/motion.js';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Men', href: '#men', sectionId: 'men' },
  { label: 'Women', href: '#women', sectionId: 'women' },
  { label: 'Kids', href: '#kids', sectionId: 'kids' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
      if (window.scrollY < 160) {
        setActiveHref('');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track visible sections so the nav underline follows scroll smoothly
  useEffect(() => {
    const targets = NAV_LINKS.map((link) => document.getElementById(link.sectionId)).filter(
      Boolean
    );
    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleNavClick = (href) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ''} ${
        menuOpen ? styles.headerMenuOpen : ''
      }`}
    >
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.brand}
          onClick={() => handleNavClick('')}
        >
          {STORE_CONFIG.name}
        </a>

        {/* Desktop navigation */}
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`${styles.navLink} ${
                      isActive ? styles.navLinkActive : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={styles.menuIcon} aria-hidden="true">
            <span
              className={`${styles.bar} ${menuOpen ? styles.barTopOpen : ''}`}
            />
            <span
              className={`${styles.bar} ${menuOpen ? styles.barBottomOpen : ''}`}
            />
          </span>
        </button>
      </div>

      {/* Subtle warm terracotta scroll-progress hairline */}
      <motion.span
        className={styles.progressBar}
        style={{ scaleX: progressScaleX }}
        aria-hidden="true"
      />

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className={styles.mobileDrawer}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
          >
            <nav
              className={`container ${styles.mobileNav}`}
              aria-label="Mobile navigation"
            >
              <ul className={styles.mobileList}>
                {NAV_LINKS.map((link, index) => (
                  <motion.li
                    key={link.href}
                    className={styles.mobileItem}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.04 * (index + 1),
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <a
                      href={link.href}
                      className={`${styles.mobileLink} ${
                        activeHref === link.href ? styles.mobileLinkActive : ''
                      }`}
                      onClick={() => handleNavClick(link.href)}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className={styles.mobileMeta}>
                <span>{STORE_CONFIG.city}</span>
                <span>{STORE_CONFIG.displayPhone}</span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
