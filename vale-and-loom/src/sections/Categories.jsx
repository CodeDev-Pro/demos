import { motion } from 'framer-motion';
import siteMedia from '../data/siteMedia.json';
import FadeImage from '../components/FadeImage.jsx';
import {
  VIEWPORT_ONCE,
  fadeGlideUp,
  staggerContainer,
  staggerItem,
} from '../lib/motion.js';
import styles from './Categories.module.css';

export default function Categories({ onSelectCategory }) {
  return (
    <section
      id="categories"
      className={styles.section}
      aria-labelledby="categories-heading"
    >
      <div className="container">
        <motion.header
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeGlideUp}
        >
          <div>
            <p className={styles.eyebrow}>Curated Departments</p>
            <h2 id="categories-heading" className={styles.heading}>
              Shop by Category
            </h2>
          </div>
          <p className={styles.note}>
            Multi-brand editions chosen for comfort, drape, and lasting wear.
          </p>
        </motion.header>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
        >
          {siteMedia.categories.map((category) => (
            <motion.article
              key={category.id}
              id={category.id}
              className={styles.cardWrap}
              variants={staggerItem}
            >
              <a
                href="#products"
                className={styles.card}
                aria-label={`Explore ${category.label} collection — ${category.subtitle}`}
                onClick={() => onSelectCategory?.(category.id)}
              >
                <div className={styles.media}>
                  <FadeImage
                    src={category.url}
                    srcSet={category.srcSet}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    alt={category.alt}
                    className={styles.image}
                    style={{ objectPosition: category.objectPosition }}
                  />
                  <div className={styles.scrim} aria-hidden="true" />
                </div>

                <div className={styles.indexTag} aria-hidden="true">
                  {category.index}
                </div>

                <div className={styles.overlayContent}>
                  <h3 className={styles.title}>{category.label}</h3>
                  <p className={styles.subtitle}>{category.subtitle}</p>
                  <div className={styles.actionRow}>
                    <span className={styles.actionLabel}>Explore</span>
                    <svg
                      className={styles.arrow}
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 9h12m0 0-4.5-4.5M15 9l-4.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="square"
                      />
                    </svg>
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
