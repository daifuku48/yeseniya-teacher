import type { ReactElement } from 'react';
import { cx } from '@/shared';
import { LANDING_CONTENT } from '../content';
import styles from './Logo.module.css';

export const Logo = ({ className }: { readonly className?: string }): ReactElement => (
  <a
    href="#top"
    className={cx(styles.logo, className)}
    aria-label={`${LANDING_CONTENT.brand.name} — на початок`}
  >
    <span className={styles.mark} aria-hidden="true" />
    {LANDING_CONTENT.brand.name}
  </a>
);
