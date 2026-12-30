import { motion } from 'framer-motion';
import { STORE_CONFIG, buildWhatsAppInquiryUrl } from '../config/store.js';
import {
  VIEWPORT_ONCE,
  staggerContainer,
  staggerItem,
} from '../lib/motion.js';
import styles from './Footer.module.css';

export default function Footer({ onSelectCategory }) {
  const year = new Date().getFullYear();
  const phoneHref = `tel:+${STORE_CONFIG.whatsappNumber}`;

  const handleCategoryLink = (category) => {
    onSelectCategory?.(category);
  };

  return (
    <footer id="contact" className={styles.footer} aria-label="Store footer">
      <div className="container">
        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
        >
          {/* Column 1: Brand */}
          <motion.div className={styles.brandCol} variants={staggerItem}>
            <a href="#top" className={styles.brand}>
              {STORE_CONFIG.name}
            </a>
            <p className={styles.tagline}>{STORE_CONFIG.tagline}</p>
            <p className={styles.brandNote}>
              Handpicked multi-brand apparel for Men, Women, and Kids in{' '}
              {STORE_CONFIG.city}. Easy sizing help and orders directly over
              WhatsApp.
            </p>
          </motion.div>

          {/* Column 2: Explore */}
          <motion.nav aria-label="Footer navigation" variants={staggerItem}>
            <h2 className={styles.colTitle}>Explore</h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="#products"
                  className={styles.link}
                  onClick={() => handleCategoryLink('men')}
                >
                  Men
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className={styles.link}
                  onClick={() => handleCategoryLink('women')}
                >
                  Women
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className={styles.link}
                  onClick={() => handleCategoryLink('kids')}
                >
                  Kids
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className={styles.link}
                  onClick={() => handleCategoryLink('all')}
                >
                  All Arrivals
                </a>
              </li>
              <li>
                <a href="#about" className={styles.link}>
                  About Us
                </a>
              </li>
            </ul>
          </motion.nav>

          {/* Column 3: Visit Us */}
          <motion.div variants={staggerItem}>
            <h2 className={styles.colTitle}>Visit Us</h2>
            <address className={styles.address}>
              <p className={styles.detailText}>{STORE_CONFIG.address}</p>
              <p className={styles.detailMuted}>{STORE_CONFIG.hours}</p>
              <p className={styles.phoneWrap}>
                <a href={phoneHref} className={styles.link}>
                  {STORE_CONFIG.displayPhone}
                </a>
              </p>
              <p className={styles.mapWrap}>
                <a
                  href={STORE_CONFIG.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  <span>Open in Google Maps</span>
                  <svg
                    className={styles.arrow}
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 12 12 4m0 0H6m6 0v6"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="square"
                    />
                  </svg>
                </a>
              </p>
            </address>
          </motion.div>

          {/* Column 4: Connect */}
          <motion.div variants={staggerItem}>
            <h2 className={styles.colTitle}>Connect</h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href={buildWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                  </svg>
                  <span className={styles.link}>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
                  </svg>
                  <span className={styles.link}>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span className={styles.link}>Facebook</span>
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {year} {STORE_CONFIG.name} · {STORE_CONFIG.city}
          </p>
          <p className={styles.demoNote}>
            Concept demo · Placeholder contact &amp; stock imagery
          </p>
          <a href="#top" className={styles.backToTop}>
            <span>Back to top</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 13V3m0 0-4 4m4-4 4 4"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="square"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
