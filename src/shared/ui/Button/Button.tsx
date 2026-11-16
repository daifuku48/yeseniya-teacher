import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement } from 'react';
import { cx } from '../../lib/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'l' | 'm';

interface ButtonStyleProps {
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly fullWidth?: boolean | undefined;
}

const buttonClassName = (
  { variant = 'primary', size = 'l', fullWidth = false }: ButtonStyleProps,
  className?: string,
): string =>
  cx(styles.button, styles[variant], styles[size], fullWidth && styles.fullWidth, className);

export type ButtonProps = ButtonStyleProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({
  variant,
  size,
  fullWidth,
  className,
  type = 'button',
  ...rest
}: ButtonProps): ReactElement => (
  <button
    type={type}
    className={buttonClassName({ variant, size, fullWidth }, className)}
    {...rest}
  />
);

export type ButtonLinkProps = ButtonStyleProps & AnchorHTMLAttributes<HTMLAnchorElement>;

/** Ссылка, которая выглядит как кнопка (например, якорь на секцию). */
export const ButtonLink = ({
  variant,
  size,
  fullWidth,
  className,
  ...rest
}: ButtonLinkProps): ReactElement => (
  <a className={buttonClassName({ variant, size, fullWidth }, className)} {...rest} />
);
