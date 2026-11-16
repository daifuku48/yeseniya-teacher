import type { ReactElement } from 'react';
import { LeadForm } from '@/features/lead-form';
import { Icon, Section } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Contact.module.css';

export const Contact = (): ReactElement => {
  const { contact } = LANDING_CONTENT;
  return (
    <Section id="contact" labelledBy="contact-title" className={styles.section}>
      <div className={styles.card}>
        <div className={styles.info}>
          <p className={styles.overline}>{contact.heading.overline}</p>
          <h2 id="contact-title" className={styles.title}>
            {contact.heading.title}
          </h2>
          {contact.heading.subtitle && (
            <p className={styles.subtitle}>{contact.heading.subtitle}</p>
          )}
          <ul className={styles.channels}>
            {contact.channels.map((channel) => (
              <li key={channel.icon}>
                <a href={channel.href} className={styles.channel}>
                  <Icon name={channel.icon} />
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.formCard}>
          <LeadForm variant="full" title={contact.formTitle} submitLabel={contact.submit} />
        </div>
      </div>
    </Section>
  );
};
