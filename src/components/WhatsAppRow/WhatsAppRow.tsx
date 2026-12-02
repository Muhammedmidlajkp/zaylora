import { ButtonAnchor } from '../Button/Button';
import { waLink } from '@/lib/whatsapp';
import styles from './WhatsAppRow.module.css';

interface WhatsAppRowProps {
  title: string;
  text: string;
  /** Message that is ready to send in the chat. Leave out for the default one. */
  message?: string;
  /** More space above the row (the Help page). */
  spaced?: boolean;
}

/** A bordered row with a short question on the left and a "Message us on WhatsApp" button. */
export function WhatsAppRow({ title, text, message, spaced = false }: WhatsAppRowProps) {
  return (
    <div className={spaced ? `${styles.wa} ${styles.spaced}` : styles.wa}>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <ButtonAnchor variant="ghost" href={waLink(message)} target="_blank" rel="noopener noreferrer">
        Message us on WhatsApp
      </ButtonAnchor>
    </div>
  );
}
