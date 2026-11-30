import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { ButtonLink } from '../Button/Button';
import { TextButton } from '../TextLink/TextLink';
import styles from './NotFound.module.css';

/** The "page not found" view. Used by the catch-all route and by routes whose id does not exist. */
export function NotFound() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/collection');
  };
  return (
    <main id="main" className={styles.nf}>
      <span className="diamond" />
      <h1>This page is not here.</h1>
      <p className="muted">The link may be old, or the piece may no longer be available.</p>
      <p className={styles.actions}>
        <ButtonLink to="/collection">Shop new pieces</ButtonLink>
        <ButtonLink to="/help" variant="ghost">Help</ButtonLink>
      </p>
      <form id="nf-form" className={styles.form} onSubmit={onSubmit}>
        <label className="sr" htmlFor="s">Search</label>
        <input id="s" placeholder="Search ZAYLORA" value={q} onChange={(e) => setQ(e.target.value)} />
        <TextButton type="submit" className={styles.go}>Search</TextButton>
      </form>
    </main>
  );
}
