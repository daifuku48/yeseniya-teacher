import type { ReactElement } from 'react';
import { Icon, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Faq.module.css';

export const Faq = (): ReactElement => {
  const { faq } = LANDING_CONTENT;
  return (
    <Section id="faq" labelledBy="faq-title">
      <SectionHeading id="faq-title" {...faq.heading} />
      <div className={styles.list}>
        {faq.items.map((item, index) => (
          <details key={index} className={styles.item} open={index === 0}>
            <summary className={styles.question}>
              {item.question}
              <Icon name="chevronDown" className={styles.chevron} />
            </summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
};
