import { useRegion } from '@/features/region/region';
import type { Region } from '@/types';
import styles from './ServiceBar.module.css';

const SEP = '  ·  ';

/** The thin line above the header: what is promised in the visitor's region, plus the India/Gulf switch. */
export function ServiceBar() {
  const { region, setRegion } = useRegion();
  return (
    <div className={styles.service} id="service" data-bg data-print-hide>
      <span id="service-text">
        {region === 'india' ? (
          <>
            Cash on delivery{SEP}Easy exchanges<span className={styles.waPart}>{SEP}WhatsApp styling help</span>
          </>
        ) : (
          <>
            Gulf delivery: details at checkout<span className={styles.waPart}>{SEP}WhatsApp styling help</span>
          </>
        )}
      </span>
      <label className="sr" htmlFor="region">
        Region
      </label>
      <select id="region" name="region" value={region} onChange={(e) => setRegion(e.target.value as Region)}>
        <option value="india">India (₹)</option>
        <option value="gulf">Gulf</option>
      </select>
    </div>
  );
}
