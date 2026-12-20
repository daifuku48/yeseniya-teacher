import type { ReactElement } from 'react';
import { LeadForm } from '@/features/lead-form';
import { Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Contact.module.css';

const { groups, contact } = LANDING_CONTENT;
const COURSE_OPTIONS: readonly string[] = [
  ...groups.courses.map((course) => course.title),
  contact.undecidedOption,
];

export const Contact = (): ReactElement => (
  <Section id="contact" tone="surface" labelledBy="contact-title" innerClassName={styles.inner}>
    <SectionHeading id="contact-title" align="left" {...contact.heading} />
    <div className={styles.form}>
      <LeadForm submitLabel={contact.submit} courses={COURSE_OPTIONS} />
    </div>
  </Section>
);
