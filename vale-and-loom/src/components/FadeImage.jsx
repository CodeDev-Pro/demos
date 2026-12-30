import { useEffect, useRef, useState } from 'react';
import styles from './FadeImage.module.css';

/**
 * Progressive image wrapper with warm earthy shimmer placeholder
 * and smooth opacity fade-in once decoded (cached images appear instantly).
 */
export default function FadeImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  style,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div
      className={`${styles.wrapper} ${loaded ? styles.loaded : ''} ${
        errored ? styles.errored : ''
      }`}
    >
      {!loaded && !errored && <span className={styles.shimmer} aria-hidden="true" />}
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        style={style}
        className={`${styles.image} ${loaded ? styles.imageVisible : ''} ${className}`}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
      />
      {errored && (
        <span className={styles.fallback} role="img" aria-label={alt}>
          Image unavailable
        </span>
      )}
    </div>
  );
}
