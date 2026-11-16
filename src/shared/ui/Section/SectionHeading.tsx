import type { ReactElement } from 'react';
import { cx } from '../../lib/cx';
import { AccentText } from './AccentText';
import styles from './Section.module.css';

export interface SectionHeadingContent {
  readonly overline: string;
  readonly title: string;
  readonly accent?: string | undefined;
  readonly subtitle?: string | undefined;
}

export interface SectionHeadingProps extends SectionHeadingContent {
  readonly id?: string | undefined;
  readonly align?: 'left' | 'center' | undefined;
}

export const SectionHeading = ({
  id,
  overline,
  title,
  accent,
  subtitle,
  align = 'center',
}: SectionHeadingProps): ReactElement => (
  <div className={cx(styles.heading, align === 'center' && styles.center)}>
    <p className={styles.overline}>{overline}</p>
    <h2 id={id} className={styles.title}>
      <AccentText text={title} accent={accent} />
    </h2>
    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
  </div>
);
