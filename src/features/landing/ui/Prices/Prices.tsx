import type { ReactElement } from 'react';
import { Card, Icon, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Prices.module.css';

export const Prices = (): ReactElement => {
  const { prices } = LANDING_CONTENT;
  return (
    <Section id="prices" labelledBy="prices-title">
      <SectionHeading id="prices-title" {...prices.heading} />
      <ul className={styles.grid}>
        {prices.plans.map((plan) => (
          <Card
            as="li"
            key={plan.name}
            highlighted={plan.featured}
            className={plan.featured ? styles.featured : undefined}
          >
            <h3 className={styles.name}>{plan.name}</h3>
            <p className={styles.price}>{plan.price}</p>
            <p className={styles.text}>{plan.text}</p>
            <ul className={styles.features}>
              {plan.features.map((feature, index) => (
                <li key={index} className={styles.feature}>
                  <span className={styles.check}>
                    <Icon name="check" size={14} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </ul>
    </Section>
  );
};
