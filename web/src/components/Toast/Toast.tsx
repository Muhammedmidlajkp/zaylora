import { useUi } from '@/features/ui/ui';
import styles from './Toast.module.css';

/** A short message at the bottom of the screen. Open it with useUi().toast("..."). */
export function Toast() {
  const { toastMessage, toastVisible } = useUi();
  return (
    <div id="toast" className={`${styles.toast} ${toastVisible ? styles.show : ''}`.trim()} role="status" aria-live="polite">
      {toastMessage}
    </div>
  );
}
