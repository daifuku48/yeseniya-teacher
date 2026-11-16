import type { ReactElement } from 'react';
import { AccentText, Button, ButtonLink, ImagePlaceholder } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Hero.module.css';

const AVATAR_COUNT = 4;

export const Hero = ({
  onRequestCallback,
}: {
  readonly onRequestCallback: () => void;
}): ReactElement => {
  const { hero } = LANDING_CONTENT;
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.badge}>{hero.badge}</p>
          <h1 id="hero-title" className={styles.title}>
            <AccentText text={hero.title} accent={hero.accent} />
          </h1>
          <p className={styles.subtitle}>{hero.subtitle}</p>
          <div className={styles.actions}>
            <Button onClick={onRequestCallback}>{hero.primaryCta}</Button>
            <ButtonLink variant="secondary" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
          <div className={styles.trust}>
            <span className={styles.avatars} aria-hidden="true">
              {Array.from({ length: AVATAR_COUNT }, (_, index) => (
                <span key={index} className={styles.avatar} />
              ))}
            </span>
            {hero.trust}
          </div>
        </div>
        <ImagePlaceholder caption={hero.imageCaption} className={styles.visual} />
      </div>
    </section>
  );
};
