import type { ReactElement } from 'react';
import { LANDING_CONTENT } from '../../content';
import { Logo } from '../Logo';
import styles from './Footer.module.css';

export const Footer = (): ReactElement => {
  const { brand, footer } = LANDING_CONTENT;
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.muted}>{brand.tagline}</p>
          </div>
          <div className={styles.columns}>
            {footer.columns.map((column) => (
              <nav key={column.title} className={styles.column} aria-label={column.title}>
                <p className={styles.columnTitle}>{column.title}</p>
                {column.links.map((link) => (
                  <a key={link.label} href={link.href} className={styles.link}>
                    {link.label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <p>{footer.copyright}</p>
          <a href={footer.privacy.href}>{footer.privacy.label}</a>
        </div>
      </div>
    </footer>
  );
};
