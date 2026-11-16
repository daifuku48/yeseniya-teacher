import type { ReactElement } from 'react';
import { ImagePlaceholder, Section, SectionHeading } from '@/shared';
import { LANDING_CONTENT } from '../../content';
import styles from './Gallery.module.css';

export const Gallery = (): ReactElement => {
  const { gallery } = LANDING_CONTENT;
  return (
    <Section id="gallery" tone="surface" labelledBy="gallery-title">
      <SectionHeading id="gallery-title" {...gallery.heading} />
      <div className={styles.grid}>
        {gallery.images.map((caption) => (
          <ImagePlaceholder key={caption} caption={caption} className={styles.item} />
        ))}
      </div>
    </Section>
  );
};
