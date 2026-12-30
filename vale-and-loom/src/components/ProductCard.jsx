import { motion } from 'framer-motion';
import { buildWhatsAppOrderUrl, formatPrice } from '../config/store.js';
import { staggerItem } from '../lib/motion.js';
import FadeImage from './FadeImage.jsx';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const formattedPrice = formatPrice(product.price);
  const whatsappUrl = buildWhatsAppOrderUrl(product);

  return (
    <motion.article className={styles.card} variants={staggerItem}>
      <div className={styles.media}>
        <FadeImage
          src={product.image}
          alt={product.alt}
          className={styles.image}
          style={{ objectPosition: product.objectPosition || 'center center' }}
        />
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <p className={styles.brand}>{product.brand}</p>
          <p className={styles.price}>{formattedPrice}</p>
        </div>

        <h3 className={styles.name}>{product.name}</h3>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsappBtn}
          aria-label={`Order ${product.name} by ${product.brand} on WhatsApp for ${formattedPrice}`}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={styles.whatsappIcon}
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
          </svg>
          <span>Order on WhatsApp</span>
        </a>
      </div>
    </motion.article>
  );
}
