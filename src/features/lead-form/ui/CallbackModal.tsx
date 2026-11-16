import { useId, type ReactElement } from 'react';
import { Modal } from '@/shared';
import { LEAD_FORM_COPY } from './copy';
import { LeadForm } from './LeadForm';
import styles from './LeadForm.module.css';

export interface CallbackModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

/** Попап «Передзвоніть мені». Форма монтируется заново при каждом открытии — состояние сбрасывается. */
export const CallbackModal = ({ isOpen, onClose }: CallbackModalProps): ReactElement => {
  const titleId = useId();
  const { callback } = LEAD_FORM_COPY;
  return (
    <Modal isOpen={isOpen} onClose={onClose} labelledBy={titleId}>
      {isOpen && (
        <>
          <h2 id={titleId} className={styles.modalTitle}>
            {callback.title}
          </h2>
          <p className={styles.modalText}>{callback.text}</p>
          <LeadForm
            variant="callback"
            submitLabel={callback.submit}
            successAction={{ label: callback.back, onClick: onClose }}
          />
        </>
      )}
    </Modal>
  );
};
