import { useId, type ReactElement, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import styles from './Field.module.css';
import { controlA11yProps, FieldShell, type FieldMessageProps } from './FieldShell';

export type TextAreaProps = FieldMessageProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> & {
    readonly label: string;
  };

export const TextArea = ({
  label,
  hint,
  error,
  className,
  ...rest
}: TextAreaProps): ReactElement => {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <textarea
        id={id}
        className={cx(styles.control, styles.textarea, error && styles.invalid, className)}
        {...controlA11yProps(id, { hint, error })}
        {...rest}
      />
    </FieldShell>
  );
};
