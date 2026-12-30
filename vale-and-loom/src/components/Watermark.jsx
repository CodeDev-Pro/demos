import { STORE_CONFIG } from '../config/store.js';
import styles from './Watermark.module.css';

/**
 * Diagonal repeating demo watermark overlay (non-interactive, hidden on print).
 * Disable cleanly in src/config/store.js via watermark.enabled = false.
 */
export default function Watermark() {
  const { enabled, text } = STORE_CONFIG.watermark || {};
  if (!enabled || !text) return null;

  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Generous tile padding prevents rotated text from ever clipping at tile edges
  const svgTile = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="300" viewBox="0 0 420 300"><g transform="rotate(-28 210 150)"><text x="210" y="150" text-anchor="middle" dominant-baseline="middle" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="600" letter-spacing="3" fill="#1F1B18" fill-opacity="0.09" stroke="#F7F4EF" stroke-opacity="0.16" stroke-width="0.9" paint-order="stroke">${escaped}</text></g></svg>`;

  const bgImage = `url("data:image/svg+xml,${encodeURIComponent(svgTile)}")`;

  return (
    <div
      className={styles.overlay}
      style={{ backgroundImage: bgImage }}
      aria-hidden="true"
    />
  );
}
