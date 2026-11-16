import { useEffect, useRef, type ReactElement, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import styles from './Modal.module.css';

export interface ModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly labelledBy: string;
  readonly children: ReactNode;
}

/** Модальное окно на нативном <dialog>: фокус-ловушка, Esc и затемнение — силами браузера. */
export const Modal = ({ isOpen, onClose, labelledBy, children }: ModalProps): ReactElement => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => {
        // Клик по затемнению: координаты вне прямоугольника окна.
        const rect = event.currentTarget.getBoundingClientRect();
        const isOutside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (event.target === event.currentTarget && isOutside) onClose();
      }}
    >
      <button type="button" className={styles.close} aria-label="Закрити" onClick={onClose}>
        <Icon name="close" />
      </button>
      {children}
    </dialog>
  );
};
