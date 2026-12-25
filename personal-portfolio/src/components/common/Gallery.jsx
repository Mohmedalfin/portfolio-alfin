import FadeIn from '../motion/FadeIn.jsx';
import ResponsiveImage from './ResponsiveImage.jsx';
import styles from './Gallery.module.css';

export default function Gallery({ images, label }) {
  return (
    <section className={`container ${styles.gallery}`} aria-label={label}>
      {images.map((image) => (
        <FadeIn key={image.src}>
          <figure>
            <ResponsiveImage image={image} className={styles.image} />
            {image.caption && <figcaption className={`meta ${styles.caption}`}>{image.caption}</figcaption>}
          </figure>
        </FadeIn>
      ))}
    </section>
  );
}
