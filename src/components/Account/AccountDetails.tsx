import { useState } from 'react';
import { useSession } from '@/features/session/session';
import { useUi } from '@/features/ui/ui';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { TextAreaField, TextField } from '../Field/Field';
import { TextButton } from '../TextLink/TextLink';
import styles from './Account.module.css';

/** Details tab: mobile (read only), name and address, and sign out. */
export function AccountDetails() {
  const { user, details, saveDetails, signOut } = useSession();
  const { toast } = useUi();
  const [name, setName] = useState(details.name ?? '');
  const [addr, setAddr] = useState(details.addr ?? '');
  return (
    <>
      <h2 className={`${styles.h2} ${styles.spaced}`}>Details</h2>
      <Box className={styles.detailsBox}>
        <TextField id="d-m" label="Mobile" value={user?.mobile ?? ''} disabled readOnly />
        <TextField id="d-n" label="Name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <TextAreaField id="d-a" label="Address" autoComplete="street-address" value={addr} onChange={(e) => setAddr(e.target.value)} />
        <Button
          id="d-save"
          onClick={() => {
            saveDetails({ name, addr });
            toast('Saved.');
          }}
        >
          Save
        </Button>{' '}
        <TextButton id="out" className={styles.out} onClick={signOut}>
          Sign out
        </TextButton>
      </Box>
    </>
  );
}
