import type { ReactElement } from 'react';
import { ButtonLink } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import { FactList } from '../FactList/FactList';
import styles from './Hero.module.css';

export const Hero = (): ReactElement => {
  const { brand, hero } = LANDING_CONTENT;
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content}>
        <p className={styles.handle}>{brand.handle}</p>
        <h1 id="hero-title" className={styles.title}>
          {hero.firstName}
          <span className={styles.lastName}>{hero.lastName}</span>
        </h1>
        <p className={styles.tagline}>{hero.tagline}</p>
        <p className={styles.description}>{hero.description}</p>
        <FactList facts={hero.facts} variant="inline" />
        <div className={styles.actions}>
          <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
          <ButtonLink variant="secondary" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>
      <div className={styles.visual}>
        <img src={hero.photo.src} alt={hero.photo.alt} className={styles.photo} />
      </div>
    </section>
  );
};
