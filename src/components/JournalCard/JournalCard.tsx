import { Link } from 'react-router';
import { Img } from '../Img/Img';
import type { JournalCardData } from '@/data/journal';
import styles from './JournalCard.module.css';

/** One journal teaser: picture, kicker, title and summary. */
export function JournalCard({ card }: { card: JournalCardData }) {
  return (
    <Link className={styles.jcard} to={`/journal/${card.slug}`}>
      <Img name={card.cover} alt={card.coverAlt} width={1200} height={1200} sizes="(min-width: 800px) 33vw, 100vw" />
      <div className={`caps muted ${styles.kicker}`}>{card.kicker}</div>
      <h3>{card.title}</h3>
      <p>{card.summary}</p>
    </Link>
  );
}

/** The three-column grid of journal cards. */
export function JournalGrid({ cards }: { cards: JournalCardData[] }) {
  return (
    <div className={styles.jgrid}>
      {cards.map((c) => (
        <JournalCard key={c.title} card={c} />
      ))}
    </div>
  );
}
