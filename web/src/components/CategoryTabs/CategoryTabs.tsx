import { Link } from 'react-router';
import { CATEGORY_TABS } from '@/lib/filters';
import type { CategoryTab } from '@/types';
import styles from './CategoryTabs.module.css';

/** Category links for the home page: each one opens the collection already narrowed to that category. */
export function CategoryNav() {
  return (
    <nav className={styles.tabs} aria-label="Browse by category">
      {CATEGORY_TABS.map((t) => (
        <Link key={t.key} className={styles.tab} to={t.key === 'all' ? '/collection' : `/collection?cat=${t.key}`}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}

/** The category tabs on the collection page. The chosen tab is pressed. */
export function CategoryTabs({ value, onChange }: { value: CategoryTab; onChange: (cat: CategoryTab) => void }) {
  return (
    <div className={`${styles.tabs} ${styles.flush}`} role="group" aria-label="Categories" id="tabs">
      {CATEGORY_TABS.map((t) => (
        <button key={t.key} type="button" className={styles.tab} data-t={t.key} aria-pressed={value === t.key} onClick={() => onChange(t.key)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
