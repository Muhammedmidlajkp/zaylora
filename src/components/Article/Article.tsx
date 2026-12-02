import { Link } from 'react-router';
import { ButtonLink } from '../Button/Button';
import { Img } from '../Img/Img';
import type { ArticleBody } from '@/data/journal';
import styles from './Article.module.css';

/** A journal article: kicker, headline, text, one figure and two buttons. */
export function Article({ article }: { article: ArticleBody }) {
  return (
    <main id="main" className="wrap">
      <article className={styles.article}>
        <div className="caps muted">
          <Link to="/journal">Journal</Link> · {article.kicker}
        </div>
        <h1>{article.title}</h1>
        <p>{article.intro}</p>
        <figure>
          <Img name={article.cover} alt={article.coverAlt} width={1200} height={1500} sizes="(min-width: 760px) 680px, 100vw" />
          <figcaption>{article.figureCaption}</figcaption>
        </figure>
        {article.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className={styles.actions}>
          <ButtonLink to="/product/mehr">Shop the Mehr Purdah</ButtonLink>
          <ButtonLink to="/atelier#book" variant="ghost">
            Book a styling call
          </ButtonLink>
        </p>
      </article>
    </main>
  );
}
