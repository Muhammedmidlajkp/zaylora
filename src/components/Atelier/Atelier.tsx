import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { Img } from '../Img/Img';
import { PageHead } from '../PageHead/PageHead';
import { Points, SplitSection, splitPortrait } from '../SplitSection/SplitSection';
import { StylingCallForm } from '../StylingCallForm/StylingCallForm';
import styles from './Atelier.module.css';

/** The Atelier page: how we design, and the form to book a styling call. */
export function Atelier() {
  const { hash } = useLocation();
  // /atelier#book: scroll to the section once the page has rendered
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [hash]);

  return (
    <main id="main">
      <Img
        name="atelier-intro"
        alt="Two artisans hand-finishing modest-fashion garments in a warm contemporary atelier"
        width={1200}
        height={675}
        sizes="100vw"
        priority
        className={styles.hero}
      />
      <div className="wrap">
        <PageHead centered>
          <div className={`caps muted ${styles.kicker}`}>
            <span className="diamond" />
            The Atelier
            <span className="diamond" />
          </div>
          <h1 className={styles.title}>Designed for coverage. Cut for you.</h1>
          <p>
            Every ZAYLORA piece starts with three questions: how much does it cover, how does it fit, and how does it feel in the heat. That is what we
            design for.
          </p>
        </PageHead>

        <SplitSection>
          <Img
            name="atelier-craft"
            alt="Artisan hands finishing lilac and stone modest-fashion fabrics"
            width={1200}
            height={1500}
            sizes="(min-width: 900px) 45vw, 100vw"
            className={splitPortrait}
          />
          <div>
            <h2>What we pay attention to</h2>
            <Points>
              <div>
                <b>Coverage you can read.</b> Sleeve, length, lining and sheerness are listed on every piece, so there are no surprises.
              </div>
              <div>
                <b>Size and length.</b> Sizes XS to XL, and purdah lengths from 52 to 58 inches.
              </div>
              <div>
                <b>Fabrics for warm days.</b> Breathable cottons, linens and Chanderi, finished with Indian craft.
              </div>
            </Points>
          </div>
        </SplitSection>

        <SplitSection as="section" id="book" reverse ruled>
          <div className={styles.bookText}>
            <h2>Book a styling call</h2>
            <p>Talk through length, fabric and colour with one of our stylists. Tell us what you are looking for and when suits you.</p>
            <StylingCallForm />
          </div>
          <Img
            name="craft-hands"
            alt="Artisan hands working a fine needle into folded modest-fashion fabric"
            width={1200}
            height={1500}
            sizes="(min-width: 900px) 45vw, 100vw"
            className={splitPortrait}
          />
        </SplitSection>
      </div>
    </main>
  );
}
