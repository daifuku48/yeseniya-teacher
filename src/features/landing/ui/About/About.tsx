import type { ReactElement } from 'react';
import { Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import { FactList } from '../FactList/FactList';
import styles from './About.module.css';

export const About = (): ReactElement => {
  const { about } = LANDING_CONTENT;
  return (
    <Section id="about" labelledBy="about-title" innerClassName={styles.inner}>
      <div className={styles.text}>
        <SectionHeading id="about-title" align="left" {...about.heading} />
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
      <FactList variant="grid" facts={about.facts} />
    </Section>
  );
};
