import type { ReactElement } from 'react';
import { ButtonLink, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Process.module.css';

export const Process = (): ReactElement => {
  const { process } = LANDING_CONTENT;
  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeading id="process-title" align="left" {...process.heading} />
      <ol className={styles.steps}>
        {process.steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepText}>{step.text}</p>
          </li>
        ))}
      </ol>
      <div>
        <ButtonLink href={process.cta.href}>{process.cta.label}</ButtonLink>
      </div>
    </Section>
  );
};
