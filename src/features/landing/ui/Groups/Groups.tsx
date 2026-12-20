import type { ReactElement } from 'react';
import { ButtonLink, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Groups.module.css';

export const Groups = (): ReactElement => {
  const { groups } = LANDING_CONTENT;
  return (
    <Section id="groups" tone="surface" labelledBy="groups-title">
      <SectionHeading id="groups-title" align="left" {...groups.heading} />
      <div className={styles.summary}>
        <p className={styles.price}>
          <strong>{groups.price.amount}</strong> {groups.price.caption}
        </p>
        <ul className={styles.format}>
          {groups.format.map((item) => (
            <li key={item.caption}>
              <strong>{item.value}</strong> {item.caption}
            </li>
          ))}
        </ul>
      </div>
      <ol className={styles.courses}>
        {groups.courses.map((course, index) => (
          <li key={course.title} className={styles.course}>
            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
            <h3 className={styles.courseTitle}>
              <span aria-hidden="true">{course.emoji}</span> {course.title}
            </h3>
            <p className={styles.courseText}>{course.text}</p>
            <p className={styles.levels}>{course.levels}</p>
          </li>
        ))}
      </ol>
      <div className={styles.undecided}>
        <div>
          <h3 className={styles.undecidedTitle}>{groups.undecided.title}</h3>
          <p>{groups.undecided.text}</p>
        </div>
        <ButtonLink variant="secondary" href={groups.undecided.cta.href}>
          {groups.undecided.cta.label}
        </ButtonLink>
      </div>
    </Section>
  );
};
