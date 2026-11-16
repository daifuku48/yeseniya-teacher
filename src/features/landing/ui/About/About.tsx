import type { ReactElement } from 'react';
import { Button, Icon, ImagePlaceholder, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './About.module.css';

export const About = ({
  onRequestCallback,
}: {
  readonly onRequestCallback: () => void;
}): ReactElement => {
  const { about, cta } = LANDING_CONTENT;
  return (
    <Section id="about" labelledBy="about-title" innerClassName={styles.inner}>
      <ImagePlaceholder caption={about.imageCaption} className={styles.visual} />
      <div className={styles.content}>
        <SectionHeading id="about-title" align="left" {...about.heading} />
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
        <ul className={styles.highlights}>
          {about.highlights.map((item) => (
            <li key={item} className={styles.highlight}>
              <span className={styles.check}>
                <Icon name="check" size={16} />
              </span>
              {item}
            </li>
          ))}
        </ul>
        <Button className={styles.cta} onClick={onRequestCallback}>
          {cta}
        </Button>
      </div>
    </Section>
  );
};
