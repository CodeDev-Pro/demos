import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STORE_CONFIG, buildWhatsAppInquiryUrl } from '../config/store.js';
import siteMedia from '../data/siteMedia.json';
import { EDITORIAL_EASE } from '../lib/motion.js';
import styles from './Hero.module.css';

const maskReveal = {
  hidden: { y: '108%', opacity: 0.001 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.78,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle editorial scroll fade and gentle drift as the user scrolls past the fold
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      aria-labelledby="hero-headline"
    >
      <div className={`container ${styles.grid}`}>
        {/* Left editorial text column */}
        <motion.div
          className={styles.content}
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <div className={styles.mask}>
            <motion.p
              className={styles.eyebrow}
              initial="hidden"
              animate="visible"
              variants={maskReveal}
              custom={0.05}
            >
              <span className={styles.eyebrowRule} aria-hidden="true" />
              <span>
                {STORE_CONFIG.name} · {STORE_CONFIG.city}
              </span>
            </motion.p>
          </div>

          <h1 id="hero-headline" className={styles.headline}>
            <span className={styles.mask}>
              <motion.span
                className={styles.headlineLine}
                initial="hidden"
                animate="visible"
                variants={maskReveal}
                custom={0.14}
              >
                New arrivals
              </motion.span>
            </span>
            <span className={styles.mask}>
              <motion.span
                className={`${styles.headlineLine} ${styles.headlineItalic}`}
                initial="hidden"
                animate="visible"
                variants={maskReveal}
                custom={0.24}
              >
                are here.
              </motion.span>
            </span>
          </h1>

          <div className={styles.mask}>
            <motion.p
              className={styles.subcopy}
              initial="hidden"
              animate="visible"
              variants={maskReveal}
              custom={0.34}
            >
              A thoughtfully curated multi-brand clothing edit for Men, Women,
              and Kids. Warm textures, sharp tailoring, and effortless ordering
              directly on WhatsApp.
            </motion.p>
          </div>

          <div className={styles.mask}>
            <motion.div
              className={styles.actions}
              initial="hidden"
              animate="visible"
              variants={maskReveal}
              custom={0.44}
            >
              <a href="#products" className={styles.primaryCta}>
                <span>Explore Collection</span>
                <svg
                  className={styles.arrowIcon}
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
                href={buildWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryLink}
              >
                Order on WhatsApp
              </a>
            </motion.div>
          </div>

          <motion.dl
            className={styles.metaStrip}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: EDITORIAL_EASE }}
          >
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Collections</dt>
              <dd className={styles.metaValue}>Men · Women · Kids</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Storefront</dt>
              <dd className={styles.metaValue}>Multi-Brand Boutique</dd>
            </div>
          </motion.dl>
        </motion.div>

        {/* Right framed portrait editorial photo */}
        <motion.figure
          className={styles.mediaColumn}
          style={{ y: imageY }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
        >
          <div className={styles.imageFrame}>
            <motion.img
              src={siteMedia.hero.url}
              srcSet={siteMedia.hero.srcSet}
              sizes="(min-width: 960px) 44vw, 100vw"
              alt={siteMedia.hero.alt}
              className={styles.image}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.15, delay: 0.15, ease: EDITORIAL_EASE }}
            />
          </div>
          <figcaption className={styles.caption}>
            <span>{siteMedia.hero.caption}</span>
            <span aria-hidden="true">01</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
