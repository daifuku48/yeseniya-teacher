import type { ReactElement, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Field.module.css';

export interface FieldMessageProps {
  readonly hint?: string | undefined;
  readonly error?: string | undefined;
}

interface FieldShellProps extends FieldMessageProps {
  readonly id: string;
  readonly label: string;
  readonly children: ReactNode;
}

export const messageId = (id: string): string => `${id}-message`;

/** Общая обёртка поля: подпись сверху, подсказка или ошибка снизу. */
export const FieldShell = ({ id, label, hint, error, children }: FieldShellProps): ReactElement => {
  const message = error ?? hint;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {children}
      {message && (
        <p id={messageId(id)} className={cx(styles.message, error && styles.error)}>
          {message}
        </p>
      )}
    </div>
  );
};

export const controlA11yProps = (
  id: string,
  { hint, error }: FieldMessageProps,
): { 'aria-invalid': boolean; 'aria-describedby': string | undefined } => ({
  'aria-invalid': Boolean(error),
  'aria-describedby': (error ?? hint) ? messageId(id) : undefined,
});
