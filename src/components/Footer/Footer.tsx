import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { api, ApiError } from '@/api';
import { CONFIG } from '@/config';
import { useUi } from '@/features/ui/ui';
import { waLink } from '@/lib/whatsapp';
import styles from './Footer.module.css';

/** Links, region note, newsletter field and the Demo notice (hidden when VITE_DEMO_MODE=false). */
export function Footer() {
  const { toast } = useUi();
  const [email, setEmail] = useState('');

  const subscribe = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await api.newsletter.subscribe(email);
      toast(CONFIG.DEMO_MODE ? 'Thank you. This is a demo: nothing was sent.' : 'Thank you for subscribing.');
      setEmail('');
    } catch (err) {
      toast(err instanceof ApiError ? err.message : 'Please enter a valid email.');
    }
  };

  return (
    <footer className={styles.site} id="site-footer" data-bg data-print-hide>
      <div className="wrap">
        <img
          className={styles.logo}
          src="/img/logo-light-480.webp"
          srcSet="/img/logo-light-480.webp 480w, /img/logo-light-960.webp 960w"
          sizes="207px"
          alt="ZAYLORA"
          width={207}
          height={57}
          loading="lazy"
        />
        <div className={styles.fgrid}>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/collection">All pieces</Link></li>
              <li><Link to="/collection?cat=sets">Everyday sets</Link></li>
              <li><Link to="/collection?cat=purdah">Purdah</Link></li>
              <li><Link to="/collection?cat=overlayers">Overlayers</Link></li>
              <li><Link to="/collection?cat=hijabs">Hijabs</Link></li>
              <li><Link to="/collection?cat=occasion">Occasion wear</Link></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><Link to="/help">Order, COD and exchanges</Link></li>
              <li><Link to="/help#sizing">Size and length guide</Link></li>
              <li><Link to="/atelier#book">Book a styling call</Link></li>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp stylists</a></li>
            </ul>
          </div>
          <div>
            <h4>Region</h4>
            <p className={styles.note}>India (₹) or Gulf. Gulf delivery details are shown at checkout.</p>
          </div>
          <div>
            <h4>Newsletter</h4>
            <form className={styles.news} id="news" noValidate onSubmit={subscribe}>
              <label className="sr" htmlFor="em">Email</label>
              <input id="em" name="email" type="email" placeholder="Your email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <div className={styles.fine}>
          <span>© ZAYLORA</span>
          {CONFIG.DEMO_MODE ? <span>Demo site · sample content and temporary photos</span> : null}
        </div>
      </div>
    </footer>
  );
}
