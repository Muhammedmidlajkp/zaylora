import { useEffect, useState, type MouseEvent } from 'react';
import { useLocation } from 'react-router';
import { Accordion } from '../Accordion/Accordion';
import { PageHead } from '../PageHead/PageHead';
import { TextField } from '../Field/Field';
import { WhatsAppRow } from '../WhatsAppRow/WhatsAppRow';
import { FAQS, HELP_TOPICS } from '@/data/faq';
import styles from './Faq.module.css';

/** Old matching rule: the question or the answer contains the search text (case does not matter). */
export const matchesFaq = (item: { question: string; answer: string }, query: string): boolean => {
  const q = query.trim().toLowerCase();
  return !q || `${item.question}${item.answer}`.toLowerCase().includes(q);
};

/** The whole Help page: search, three topic cards, the questions and the WhatsApp row. */
export function Faq() {
  const { hash } = useLocation();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<Record<string, boolean>>({ sizing: true });

  // /help#sizing opens that question
  useEffect(() => {
    if (!hash) return;
    let id = '';
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    if (FAQS.some((f) => f.id === id)) {
      setOpen((o) => ({ ...o, [id]: true }));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
  }, [hash]);

  const openTopic = (e: MouseEvent, id: string) => {
    e.preventDefault();
    setOpen((o) => ({ ...o, [id]: true }));
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  };

  return (
    <main id="main" className="wrap">
      <PageHead>
        <h1>How can we help?</h1>
        <TextField
          id="hq"
          label="Search help"
          hideLabel
          className={styles.search}
          placeholder="Search: length, cash on delivery, exchange"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </PageHead>
      <div className={styles.topics} id="topics">
        {HELP_TOPICS.map((t) => (
          <a key={t.faqId} className={styles.hcard} href={`#${t.faqId}`} onClick={(e) => openTopic(e, t.faqId)}>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </a>
        ))}
      </div>

      <section className={styles.faqs}>
        <div id="faqs">
          {FAQS.map((f) => (
            <Accordion
              key={f.id}
              id={f.id}
              title={f.question}
              open={!!open[f.id]}
              onToggle={(v) => setOpen((o) => (o[f.id] === v ? o : { ...o, [f.id]: v }))}
              visible={matchesFaq(f, query)}
            >
              {f.answer}
            </Accordion>
          ))}
        </div>
        <WhatsAppRow spaced title="Still have a question?" text="Our stylists reply on WhatsApp." message="Hi ZAYLORA, I have a question." />
      </section>
    </main>
  );
}
