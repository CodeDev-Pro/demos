import { motion } from 'framer-motion';
import { STORE_CONFIG, buildWhatsAppInquiryUrl } from '../config/store.js';
import siteMedia from '../data/siteMedia.json';
import FadeImage from '../components/FadeImage.jsx';
import {
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
  staggerContainer,
  staggerItem,
} from '../lib/motion.js';
import styles from './About.module.css';

export default function About() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <div className={`container ${styles.grid}`}>
        {/* Left framed boutique photo */}
        <motion.figure
          className={styles.mediaColumn}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        >
          <div className={styles.imageFrame}>
            <motion.div
              className={styles.imageInner}
              initial={{ scale: 1.04 }}
              whileInView={{ scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
            >
              <FadeImage
                src={siteMedia.about.url}
                srcSet={siteMedia.about.srcSet}
                sizes="(min-width: 960px) 44vw, 100vw"
                alt={siteMedia.about.alt}
                className={styles.image}
              />
            </motion.div>
          </div>
          <figcaption className={styles.caption}>
            <span>{siteMedia.about.caption}</span>
            <span aria-hidden="true">EST.</span>
          </figcaption>
        </motion.figure>

        {/* Right story & Srinagar location column */}
        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
        >
          <motion.p className={styles.eyebrow} variants={staggerItem}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <span>Our Story · {STORE_CONFIG.city}</span>
          </motion.p>

          <motion.h2
            id="about-heading"
            className={styles.heading}
            variants={staggerItem}
          >
            Thoughtfully chosen pieces, gathered under one roof.
          </motion.h2>

          <motion.p className={styles.paragraph} variants={staggerItem}>
            {STORE_CONFIG.name} brings trusted labels and independent makers
            together in the heart of Srinagar. Every rack is edited by hand for
            seasonal warmth, breathable fabrics, and silhouettes that outlast a
            single trend — across Men, Women, and Kids.
          </motion.p>

          <motion.p className={styles.paragraph} variants={staggerItem}>
            Whether you prefer visiting our store to feel the weave in person or
            reserving your size straight from your phone, our team replies
            promptly on WhatsApp with sizing guidance and same-day availability.
          </motion.p>

          <motion.dl className={styles.detailsList} variants={staggerItem}>
            <div className={styles.detailRow}>
              <dt className={styles.detailLabel}>Location</dt>
              <dd className={styles.detailValue}>{STORE_CONFIG.address}</dd>
            </div>
            <div className={styles.detailRow}>
              <dt className={styles.detailLabel}>Opening Hours</dt>
              <dd className={styles.detailValue}>{STORE_CONFIG.hours}</dd>
            </div>
            <div className={styles.detailRow}>
              <dt className={styles.detailLabel}>Direct Desk</dt>
              <dd className={styles.detailValue}>{STORE_CONFIG.displayPhone}</dd>
            </div>
          </motion.dl>

          <motion.div className={styles.actions} variants={staggerItem}>
            <a
              href={STORE_CONFIG.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.directionsLink}
            >
              <span>Get Directions</span>
              <svg
                className={styles.arrow}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8h10m0 0L9 4m4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              </svg>
            </a>

            <a
              href={buildWhatsAppInquiryUrl(
                `Hello ${STORE_CONFIG.name}, I'd love to check store timings or ask about availability.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryLink}
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
