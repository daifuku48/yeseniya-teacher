import type { ReactElement } from 'react';
import { Card, Icon, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Reviews.module.css';

const RATING = 5;

export const Reviews = (): ReactElement => {
  const { reviews } = LANDING_CONTENT;
  return (
    <Section id="reviews" tone="soft" labelledBy="reviews-title">
      <SectionHeading id="reviews-title" {...reviews.heading} />
      <ul className={styles.list}>
        {reviews.items.map((review) => (
          <Card as="li" key={review.name} className={styles.card}>
            <span className={styles.rating} role="img" aria-label={`Оцінка ${String(RATING)} з 5`}>
              {Array.from({ length: RATING }, (_, index) => (
                <Icon key={index} name="star" size={18} />
              ))}
            </span>
            <blockquote className={styles.quote}>{review.quote}</blockquote>
            <div className={styles.author}>
              <span className={styles.avatar} aria-hidden="true" />
              <div>
                <p className={styles.name}>{review.name}</p>
                <p className={styles.role}>{review.role}</p>
              </div>
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
};
