import { useId, useState, type ReactElement } from 'react';
import { Button, Icon } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import { Logo } from '../Logo';
import styles from './Header.module.css';

interface HeaderProps {
  readonly onRequestCallback: () => void;
}

const NavLinks = ({ onNavigate }: { readonly onNavigate?: () => void }): ReactElement => (
  <nav className={styles.nav} aria-label="Головне меню">
    {LANDING_CONTENT.nav.map((link) => (
      <a key={link.href} href={link.href} className={styles.link} onClick={onNavigate}>
        {link.label}
      </a>
    ))}
  </nav>
);

export const Header = ({ onRequestCallback }: HeaderProps): ReactElement => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const panelId = useId();
  const closeMenu = (): void => {
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logo />
        <NavLinks />
        <Button size="m" className={styles.desktopCta} onClick={onRequestCallback}>
          {LANDING_CONTENT.cta}
        </Button>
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
        <Button
          fullWidth
          onClick={() => {
            closeMenu();
            onRequestCallback();
          }}
        >
          {LANDING_CONTENT.cta}
        </Button>
      </div>
    </header>
  );
};
