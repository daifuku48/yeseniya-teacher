import type { ReactElement } from 'react';
import { cx } from '@/shared';
import type { Fact } from '../../content.types';
import styles from './FactList.module.css';

export interface FactListProps {
  /** `inline` — строки с акцентной полосой слева, `grid` — карточки сеткой. */
  readonly variant: 'inline' | 'grid';
  readonly facts: readonly Fact[];
}

export const FactList = ({ variant, facts }: FactListProps): ReactElement => (
  <ul className={cx(styles.list, styles[variant])}>
    {facts.map((fact) => (
      <li key={fact.title} className={styles.item}>
        <span className={styles.emoji} aria-hidden="true">
          {fact.emoji}
        </span>
        <p className={styles.text}>
          <strong>{fact.title}</strong>
          <span>{fact.text}</span>
        </p>
      </li>
    ))}
  </ul>
);
