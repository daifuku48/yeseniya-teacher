import type { ReactElement } from 'react';
import { Section } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Stats.module.css';

export const Stats = (): ReactElement => (
  <Section tone="surface" className={styles.section}>
    <h2 className="visually-hidden">Lorem ipsum у цифрах</h2>
    <dl className={styles.list}>
      {LANDING_CONTENT.stats.map((stat) => (
        <div key={stat.value} className={styles.item}>
          <dt className={styles.caption}>{stat.caption}</dt>
          <dd className={styles.value}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  </Section>
);
