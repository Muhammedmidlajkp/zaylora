import type { Colour } from '@/types';
import styles from './Swatches.module.css';

interface SwatchesProps {
  colours: Colour[];
  /** Name of the pressed swatch. */
  selected: string;
  onSelect?: (name: string) => void;
  /** Accessible name of the group. Leave out for a single swatch. */
  label?: string;
  id?: string;
  /** The product page version has tighter margins. */
  compact?: boolean;
}

/** Colour squares. The pressed one has the small gold diamond under it. */
export function Swatches({ colours, selected, onSelect, label, id, compact = false }: SwatchesProps) {
  return (
    <div id={id} className={`${styles.swatches} ${compact ? styles.pdp : ''}`.trim()} {...(label ? { role: 'group', 'aria-label': label } : {})}>
      {colours.map((c) => (
        <button
          key={c.name}
          type="button"
          className={styles.sw}
          style={{ background: c.hex }}
          aria-pressed={selected === c.name}
          aria-label={c.name}
          data-n={c.name}
          data-hex={c.hex}
          onClick={() => onSelect?.(c.name)}
        />
      ))}
    </div>
  );
}
