import type { InputHTMLAttributes, ReactElement, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Field.module.css';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  readonly children: ReactNode;
  readonly error?: string | undefined;
};

export const Checkbox = ({ children, error, className, ...rest }: CheckboxProps): ReactElement => (
  <div className={styles.field}>
    <label className={cx(styles.checkbox, className)}>
      <input
        type="checkbox"
        className={styles.checkboxInput}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      <span>{children}</span>
    </label>
    {error && <p className={cx(styles.message, styles.error)}>{error}</p>}
  </div>
);
