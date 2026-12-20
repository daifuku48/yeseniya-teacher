import { useId, type ReactElement, type SelectHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import styles from './Field.module.css';
import { controlA11yProps, FieldShell, type FieldMessageProps } from './FieldShell';

export type SelectProps = FieldMessageProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'children'> & {
    readonly label: string;
    /** Подпись пустого варианта — выбор остаётся необязательным. */
    readonly placeholder: string;
    readonly options: readonly string[];
  };

export const Select = ({
  label,
  placeholder,
  options,
  hint,
  error,
  className,
  ...rest
}: SelectProps): ReactElement => {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        className={cx(styles.control, styles.select, error && styles.invalid, className)}
        {...controlA11yProps(id, { hint, error })}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldShell>
  );
};
