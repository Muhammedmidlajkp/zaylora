import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useBag } from '@/features/bag/bag';
import { useUi } from '@/features/ui/ui';
import styles from './Header.module.css';

const LOGO_SIZES = '(min-width:900px) 206px, 140px';

/** Logo, main navigation, search, account and bag. On phones the navigation moves into the Menu panel. */
export function Header() {
  const { count } = useBag();
  const { openSheet } = useUi();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        document.getElementById('menu-btn')?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={styles.site} data-bg data-print-hide>
        <div className={styles.bar}>
          <nav aria-label="Primary">
            <NavLink to="/collection" end>
              Shop
            </NavLink>
            <Link to="/collection?cat=hijabs">Hijabs</Link>
            <NavLink to="/atelier">Atelier</NavLink>
            <NavLink to="/journal">Journal</NavLink>
            <NavLink to="/help">Help</NavLink>
          </nav>
          <button
            type="button"
            className={`${styles.tool} ${styles.menuBtn}`}
            id="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mnav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <Link className={styles.logo} to="/" aria-label="ZAYLORA home">
            <img
              src="/img/logo-dark-480.webp"
              srcSet="/img/logo-dark-480.webp 480w, /img/logo-dark-960.webp 960w"
              sizes={LOGO_SIZES}
              alt="ZAYLORA"
              width={207}
              height={57}
            />
          </Link>
          <div className={styles.tools}>
            <button type="button" className={`${styles.tool} ${styles.hideS}`} id="search-btn" aria-haspopup="dialog" onClick={() => openSheet('search')}>
              Search
            </button>
            <Link className={`${styles.tool} ${styles.hideS}`} to="/account">
              Account
            </Link>
            <button type="button" className={styles.tool} id="bag-btn" aria-haspopup="dialog" onClick={() => openSheet('bag')}>
              Bag (<span id="bag-count" aria-live="polite">{count}</span>)<span className="sr"> items, open bag</span>
            </button>
          </div>
        </div>
      </header>
      <nav className={`${styles.mnav} ${menuOpen ? styles.mnavOpen : ''}`.trim()} id="mnav" aria-label="Menu" data-bg data-print-hide>
        <Link to="/collection">Shop all</Link>
        <Link to="/collection?cat=purdah">Purdah</Link>
        <Link to="/collection?cat=hijabs">Hijabs</Link>
        <Link to="/atelier">The Atelier</Link>
        <Link to="/journal">Journal</Link>
        <Link to="/help">Help</Link>
        <Link to="/account">Account</Link>
      </nav>
    </>
  );
}
