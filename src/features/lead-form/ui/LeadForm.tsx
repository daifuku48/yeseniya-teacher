import type { ReactElement } from 'react';
import { Button, Checkbox, TextArea, TextField } from '@/shared';
import { LEAD_FORM_COPY } from './copy';
import styles from './LeadForm.module.css';
import { LeadSuccess } from './LeadSuccess';
import { useLeadForm } from './useLeadForm';

export type LeadFormVariant = 'full' | 'callback';

type TextFieldName = keyof typeof LEAD_FORM_COPY.fields;

const VARIANT_FIELDS: Record<LeadFormVariant, readonly TextFieldName[]> = {
  full: ['name', 'phone', 'email'],
  callback: ['name', 'phone'],
};

export interface LeadFormProps {
  readonly variant: LeadFormVariant;
  readonly submitLabel: string;
  readonly title?: string | undefined;
  /** Действие на экране успеха. По умолчанию — показать форму снова. */
  readonly successAction?: { readonly label: string; readonly onClick: () => void } | undefined;
}

export const LeadForm = ({
  variant,
  submitLabel,
  title,
  successAction,
}: LeadFormProps): ReactElement => {
  const { state, fieldErrors, onSubmit, onChange, reset } = useLeadForm();

  if (state.status === 'success') {
    return (
      <LeadSuccess
        actionLabel={successAction?.label ?? LEAD_FORM_COPY.success.again}
        onAction={successAction?.onClick ?? reset}
      />
    );
  }

  const isSubmitting = state.status === 'submitting';
  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
      onChange={onChange}
      noValidate
      aria-busy={isSubmitting}
    >
      {title && <h3 className={styles.title}>{title}</h3>}
      {VARIANT_FIELDS[variant].map((name) => (
        <TextField
          key={name}
          name={name}
          error={fieldErrors[name]}
          {...LEAD_FORM_COPY.fields[name]}
        />
      ))}
      {variant === 'full' && (
        <TextArea name="comment" error={fieldErrors.comment} {...LEAD_FORM_COPY.comment} />
      )}
      <Checkbox name="consent" error={fieldErrors.consent}>
        {LEAD_FORM_COPY.consent}
      </Checkbox>
      {state.status === 'failed' && (
        <p className={styles.alert} role="alert">
          {LEAD_FORM_COPY.deliveryError}
        </p>
      )}
      <Button type="submit" fullWidth disabled={isSubmitting}>
        {isSubmitting ? LEAD_FORM_COPY.submitting : submitLabel}
      </Button>
    </form>
  );
};
