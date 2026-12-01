import { Chip } from '../Chip/Chip';
import styles from './SizeChips.module.css';

interface SizeChipsProps {
  sizes: string[];
  selected: string | null;
  onSelect: (size: string) => void;
  id?: string;
}

/** The row of size chips on the product page. The picked size is pressed. */
export function SizeChips({ sizes, selected, onSelect, id = 'sizes' }: SizeChipsProps) {
  return (
    <div className={styles.sizes} id={id} role="group" aria-label="Size">
      {sizes.map((s) => (
        <Chip key={s} className={styles.chip} pressed={s === selected} data-s={s} onClick={() => onSelect(s)}>
          {s}
        </Chip>
      ))}
    </div>
  );
}
