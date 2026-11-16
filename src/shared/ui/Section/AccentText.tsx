import type { ReactElement } from 'react';
import { splitByAccent } from '../../lib/highlight';
import styles from './Section.module.css';

export interface AccentTextProps {
  readonly text: string;
  readonly accent?: string | undefined;
}

/** Текст, в котором фрагмент `accent` выделен фирменным цветом. */
export const AccentText = ({ text, accent }: AccentTextProps): ReactElement => (
  <>
    {splitByAccent(text, accent).map((part, index) =>
      part.isAccent ? (
        <span key={index} className={styles.accent}>
          {part.text}
        </span>
      ) : (
        part.text
      ),
    )}
  </>
);
