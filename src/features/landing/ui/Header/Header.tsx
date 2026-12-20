import { useId, useState, type ReactElement } from 'react';
import { ButtonLink, Icon } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import { Logo } from '../Logo';
import styles from './Header.module.css';

const NavLinks = ({ onNavigate }: { readonly onNavigate?: () => void }): ReactElement => (
  <nav className={styles.nav} aria-label="Головне меню">
    {LANDING_CONTENT.nav.map((link) => (
      <a key={link.href} href={link.href} className={styles.link} onClick={onNavigate}>
        {link.label}
      </a>
    ))}
  </nav>
);

export const Header = (): ReactElement => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const panelId = useId();
  const { cta } = LANDING_CONTENT;
  const closeMenu = (): void => {
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logo />
        <NavLinks />
        <ButtonLink size="m" className={styles.desktopCta} href={cta.href}>
          {cta.label}
        </ButtonLink>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls={panelId}
          aria-label={isMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} size={28} />
        </button>
      </div>
      <div id={panelId} className={styles.panel} hidden={!isMenuOpen}>
        <NavLinks onNavigate={closeMenu} />
        <ButtonLink fullWidth href={cta.href} onClick={closeMenu}>
          {cta.label}
        </ButtonLink>
      </div>
    </header>
  );
};
