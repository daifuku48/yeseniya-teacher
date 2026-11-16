import type { ReactElement } from 'react';
import { Button, Icon } from '@/shared';
import { LEAD_FORM_COPY } from './copy';
import styles from './LeadForm.module.css';

export interface LeadSuccessProps {
  readonly actionLabel: string;
  readonly onAction: () => void;
}

export const LeadSuccess = ({ actionLabel, onAction }: LeadSuccessProps): ReactElement => (
  <div className={styles.success} role="status">
    <span className={styles.successIcon}>
      <Icon name="check" size={28} />
    </span>
    <h3 className={styles.successTitle}>{LEAD_FORM_COPY.success.title}</h3>
    <p className={styles.successText}>{LEAD_FORM_COPY.success.text}</p>
    <Button variant="secondary" onClick={onAction}>
      {actionLabel}
    </Button>
  </div>
);
