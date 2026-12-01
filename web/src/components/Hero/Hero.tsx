import { ButtonLink } from '../Button/Button';
import { ChipLink } from '../Chip/Chip';
import { Img, srcSetFor } from '../Img/Img';
import { TextLink } from '../TextLink/TextLink';
import styles from './Hero.module.css';

const COVERAGE = [
  { label: 'Full sleeve', to: '/collection?sleeve=full' },
  { label: 'Ankle length', to: '/collection?length=ankle' },
  { label: 'Lined', to: '/collection?lining=lined' },
  { label: 'Opaque', to: '/collection?sheer=opaque' },
];

/** The home page opening: season photo (phone or desktop picture), headline, two actions and the coverage chips. */
export function Hero() {
  return (
    <section className={styles.hero} aria-label="Winter 26">
      <picture>
        <source media="(min-width:900px)" srcSet={srcSetFor('hero-desktop')} sizes="100vw" />
        <Img name="hero-phone" alt="Soft light through linen curtains" width={800} height={1000} sizes="100vw" priority />
      </picture>
      <div className={styles.copy}>
        <div className={`caps muted ${styles.season}`}>
          <span className="diamond" />
          Winter 26
          <span className="diamond" />
        </div>
        <h1>Modest, cut for how you really dress.</h1>
        <p>
          Full-coverage pieces in breathable fabrics, finished with the crafts of the subcontinent. Know the sleeve, the length and the lining before you
          order.
        </p>
        <div className={styles.actions}>
          <ButtonLink to="/collection">Shop new pieces</ButtonLink>
          <TextLink to="/product/mehr#fit">Find your size and length</TextLink>
        </div>
        <div className={styles.chips} role="group" aria-label="Shop by coverage">
          {COVERAGE.map((c) => (
            <ChipLink key={c.to} to={c.to}>
              {c.label}
            </ChipLink>
          ))}
        </div>
      </div>
    </section>
  );
}
