import { AnimatePresence, motion } from 'framer-motion';
import products from '../data/products.json';
import ProductCard from '../components/ProductCard.jsx';
import {
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
  fadeGlideUp,
  staggerContainer,
} from '../lib/motion.js';
import styles from './ProductGrid.module.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' },
];

export default function ProductGrid({ activeCategory, onCategoryChange }) {
  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((product) => product.category === activeCategory);

  const countFor = (id) =>
    id === 'all'
      ? products.length
      : products.filter((item) => item.category === id).length;

  return (
    <section
      id="products"
      className={styles.section}
      aria-labelledby="products-heading"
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
            <p className={styles.eyebrow}>Seasonal Edit</p>
            <h2 id="products-heading" className={styles.heading}>
              Featured Pieces
            </h2>
          </div>

          <div
            className={styles.filterBar}
            role="tablist"
            aria-label="Filter products by category"
          >
            {FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="product-grid-panel"
                  className={`${styles.filterTab} ${
                    isActive ? styles.filterTabActive : ''
                  }`}
                  onClick={() => onCategoryChange(filter.id)}
                >
                  <span>{filter.label}</span>
                  <span className={styles.filterCount}>({countFor(filter.id)})</span>
                  {isActive && (
                    <motion.span
                      layoutId="productFilterUnderline"
                      className={styles.activeRule}
                      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.header>

        <div
          id="product-grid-panel"
          role="tabpanel"
          aria-live="polite"
          aria-label={`${activeCategory} products`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className={styles.grid}
              initial="hidden"
              animate="visible"
              exit={{
                opacity: 0,
                y: 8,
                transition: { duration: 0.2, ease: EDITORIAL_EASE },
              }}
              variants={staggerContainer}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className={styles.footNote}>
          Tap any <strong>Order on WhatsApp</strong> button to message our store
          directly with the item name and price pre-filled.
        </p>
      </div>
    </section>
  );
}
