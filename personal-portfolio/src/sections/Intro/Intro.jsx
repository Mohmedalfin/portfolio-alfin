import FadeIn from '../../components/motion/FadeIn.jsx';
import WordReveal from '../../components/motion/WordReveal.jsx';
import RoundButton from '../../components/ui/RoundButton.jsx';
import { paths } from '../../config/routes.js';
import styles from './Intro.module.css';

export default function Intro({ headline, text, action }) {
  return (
    <section className="container section grid">
      <WordReveal as="h2" text={headline} className={styles.headline} />
      <FadeIn className={styles.side}>
        <p>{text}</p>
        <RoundButton to={paths.about}>{action}</RoundButton>
      </FadeIn>
    </section>
  );
}
