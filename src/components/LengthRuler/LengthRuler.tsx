import styles from './LengthRuler.module.css';

interface LengthRulerProps {
  lengths: number[];
  selected: number | null;
  onSelect: (length: number) => void;
  id?: string;
}

/** A tape-measure style length picker (52 to 58 inches). The picked length shows a gold diamond. */
export function LengthRuler({ lengths, selected, onSelect, id = 'ticks' }: LengthRulerProps) {
  return (
    <div className={styles.ruler} role="group" aria-label="Length in inches">
      <div className={styles.line} />
      <div className={styles.ticks} id={id}>
        {lengths.map((l) => (
          <button
            key={l}
            type="button"
            className={styles.tick}
            aria-pressed={l === selected}
            data-l={l}
            aria-label={`${l} inches`}
            onClick={() => onSelect(l)}
          >
            <i />
            <span>{l}&quot;</span>
          </button>
        ))}
      </div>
    </div>
  );
}
