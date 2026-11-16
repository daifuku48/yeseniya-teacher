import type { ReactElement } from 'react';
import { Card, Icon, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Benefits.module.css';

export const Benefits = (): ReactElement => {
  const { benefits } = LANDING_CONTENT;
  return (
    <Section id="benefits" labelledBy="benefits-title">
      <SectionHeading id="benefits-title" {...benefits.heading} />
      <ul className={styles.grid}>
        {benefits.items.map((item) => (
          <Card as="li" key={item.title}>
            <span className={styles.badge}>
              <Icon name="sparkle" />
            </span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </Card>
        ))}
      </ul>
    </Section>
  );
};
