import { waLink } from '@/lib/whatsapp';
import { ButtonAnchor } from '../Button/Button';
import { Section, SectionHead } from '../Section/Section';
import styles from './OrderSteps.module.css';

const STEPS = [
  { title: 'Order', text: 'Choose your size and length. Both are on the page before you add to bag.' },
  { title: 'Cash on delivery', text: 'Pay when your order arrives.' },
  { title: 'Try it on', text: 'Check the fit and the coverage at home.' },
  { title: 'Exchange', text: 'Easy exchanges if the size or length is not right.' },
];

/** "How ordering works": four steps, then the WhatsApp row. */
export function OrderSteps() {
  return (
    <Section id="help" labelledBy="help-h" flush>
      <SectionHead>
        <h2 id="help-h">How ordering works</h2>
      </SectionHead>
      <div className={styles.steps}>
        {STEPS.map((s, i) => (
          <div className={styles.step} key={s.title}>
            <div className={styles.n}>{i + 1}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      <div className={styles.wa}>
        <div>
          <h3>Not sure of your length?</h3>
          <p>Our stylists will help you choose on WhatsApp.</p>
        </div>
        <ButtonAnchor variant="ghost" href={waLink()} target="_blank" rel="noopener noreferrer">
          Message us on WhatsApp
        </ButtonAnchor>
      </div>
    </Section>
  );
}
