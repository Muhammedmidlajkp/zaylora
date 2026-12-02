import { useUi } from '@/features/ui/ui';
import styles from './Toast.module.css';

/** A short message at the bottom of the screen. Open it with useUi().toast("..."). */
export function Toast() {
  const { toastMessage, toastVisible } = useUi();
  // The plain "show" class lets tests wait for the message to fade (module class names are hashed).
  return (
    <div id="toast" className={`${styles.toast} ${toastVisible ? `${styles.show} show` : ''}`.trim()} role="status" aria-live="polite">
      {toastMessage}
    </div>
  );
}
