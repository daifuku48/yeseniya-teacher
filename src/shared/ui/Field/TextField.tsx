import { useId, type InputHTMLAttributes, type ReactElement } from 'react';
import { cx } from '../../lib/cx';
import styles from './Field.module.css';
import { controlA11yProps, FieldShell, type FieldMessageProps } from './FieldShell';

export type TextFieldProps = FieldMessageProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
    readonly label: string;
  };

export const TextField = ({
  label,
  hint,
  error,
  className,
  ...rest
}: TextFieldProps): ReactElement => {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        className={cx(styles.control, error && styles.invalid, className)}
        {...controlA11yProps(id, { hint, error })}
        {...rest}
      />
    </FieldShell>
  );
};
