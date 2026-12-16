import { useState } from 'react';
import { ButtonLink } from '../Button/Button';
import { Img } from '../Img/Img';
import { Section } from '../Section/Section';
import { Swatches } from '../Swatches/Swatches';
import styles from './HijabMatch.module.css';

const HIJAB_COLOURS = [
  { name: 'Sand', hex: '#D8C3A5' },
  { name: 'Rose', hex: '#C9A39A' },
  { name: 'Taupe', hex: '#9A8676' },
  { name: 'Ivory', hex: '#EFE6D9' },
];

/** "A hijab chosen to sit with every set": photo, four colour swatches and the link to the hijabs. */
export function HijabMatch() {
  const [colour, setColour] = useState('Sand');
  return (
    <Section id="match" labelledBy="match-h" flush>
      <hr className={`hair ${styles.rule}`} />
      <div className={styles.match}>
        <Img name="hijab-match-set" alt="Two women wearing sand and blush hijabs with softly coordinated modest looks" width={800} height={1000} sizes="(min-width:900px) 45vw, 100vw" />
        <div>
          <div className={`caps muted ${styles.cap}`}>Hijab match</div>
          <h2 id="match-h">A hijab chosen to sit with every set.</h2>
          <p>Pick your piece, then the hijab that is colour-matched to it, so the whole look is one calm tone.</p>
          <Swatches colours={HIJAB_COLOURS} selected={colour} onSelect={setColour} label="Hijab colour" />
          <div className={styles.label} id="sw-label">
            {colour}
          </div>
          <ButtonLink to="/collection?cat=hijabs" variant="ghost">
            Shop hijabs
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
