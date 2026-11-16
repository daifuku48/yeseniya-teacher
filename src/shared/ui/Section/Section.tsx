import type { ReactElement, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Section.module.css';

export type SectionTone = 'page' | 'surface' | 'soft';

export interface SectionProps {
  readonly id?: string | undefined;
  readonly tone?: SectionTone | undefined;
  readonly className?: string | undefined;
  readonly innerClassName?: string | undefined;
  readonly labelledBy?: string | undefined;
  readonly children: ReactNode;
}

/** Секция лендинга: фон на всю ширину и контент в контейнере 1200px. */
export const Section = ({
  id,
  tone = 'page',
  className,
  innerClassName,
  labelledBy,
  children,
}: SectionProps): ReactElement => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    className={cx(styles.section, styles[tone], className)}
  >
    <div className={cx(styles.inner, innerClassName)}>{children}</div>
  </section>
);
