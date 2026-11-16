import type { HTMLAttributes, ReactElement } from 'react';
import { cx } from '../../lib/cx';
import styles from './Card.module.css';

export type CardProps = HTMLAttributes<HTMLElement> & {
  readonly highlighted?: boolean | undefined;
  readonly as?: 'article' | 'div' | 'li' | undefined;
};

/** Белая карточка с тенью — основа для карточек преимуществ, цен и отзывов. */
export const Card = ({
  highlighted = false,
  as: Tag = 'article',
  className,
  ...rest
}: CardProps): ReactElement => (
  <Tag className={cx(styles.card, highlighted && styles.highlighted, className)} {...rest} />
);
