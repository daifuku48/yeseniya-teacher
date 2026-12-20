import type { ReactElement } from 'react';
import { LANDING_CONTENT } from '../../content';
import styles from './Footer.module.css';

export const Footer = (): ReactElement => {
  const { brand, footer } = LANDING_CONTENT;
  return (
    <footer className={styles.footer}>
      <p className={styles.brand}>{brand.handle}</p>
      <p>{footer.copyright}</p>
    </footer>
  );
};
