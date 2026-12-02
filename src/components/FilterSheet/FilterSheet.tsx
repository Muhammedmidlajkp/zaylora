import { FILTER_GROUPS, type FilterGroup, type ProductFilters } from '@/lib/filters';
import { Button } from '../Button/Button';
import { Chip } from '../Chip/Chip';
import { Sheet, SheetBody } from '../Sheet/Sheet';
import { TextButton } from '../TextLink/TextLink';
import styles from './FilterSheet.module.css';

interface FilterSheetProps {
  filters: ProductFilters;
  /** How many pieces match right now, shown on the button. */
  count: number;
  onToggle: (group: FilterGroup, value: string) => void;
  onClear: () => void;
  onClose: () => void;
}

/** The quiet filter: a bottom sheet on phones and a right drawer on larger screens. */
export function FilterSheet({ filters, count, onToggle, onClear, onClose }: FilterSheetProps) {
  return (
    <Sheet id="filter" variant="filter" labelledBy="filter-h">
      <header>
        <h2 id="filter-h">Filter</h2>
        <button type="button" className={styles.close} id="close-filter" onClick={onClose}>
          Close<span className="sr"> filter</span>
        </button>
      </header>
      <SheetBody>
        {FILTER_GROUPS.map(({ group, title, options }) => (
          <div className={styles.fgroup} key={group}>
            <h3>{title}</h3>
            <div className={styles.chips} data-k={group}>
              {options.map((o) => (
                <Chip key={o.value} data-v={o.value} pressed={filters[group].includes(o.value)} onClick={() => onToggle(group, o.value)}>
                  {o.label}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </SheetBody>
      <footer>
        <TextButton id="clear" onClick={onClear}>
          Clear all
        </TextButton>
        <Button id="show" className={styles.grow} onClick={onClose}>
          <span id="show-label">{`Show ${count} ${count === 1 ? 'piece' : 'pieces'}`}</span>
        </Button>
      </footer>
    </Sheet>
  );
}
