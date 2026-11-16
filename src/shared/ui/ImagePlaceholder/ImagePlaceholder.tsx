import type { ReactElement } from 'react';
import { cx } from '../../lib/cx';
import { Icon } from '../Icon/Icon';
import styles from './ImagePlaceholder.module.css';

export interface ImagePlaceholderProps {
  readonly caption: string;
  readonly className?: string | undefined;
}

/** Заглушка под фото. Заменить на <img>, когда появятся реальные фотографии. */
export const ImagePlaceholder = ({ caption, className }: ImagePlaceholderProps): ReactElement => (
  <figure className={cx(styles.placeholder, className)} role="img" aria-label={caption}>
    <Icon name="image" size={40} className={styles.icon} />
    <figcaption>{caption}</figcaption>
  </figure>
);
