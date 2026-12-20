import type { ReactElement } from 'react';
import { Button, Checkbox, Select, TextArea, TextField } from '@/shared';
import { LEAD_FORM_COPY } from './copy';
import styles from './LeadForm.module.css';
import { LeadSuccess } from './LeadSuccess';
import { useLeadForm } from './useLeadForm';

export interface LeadFormProps {
  readonly submitLabel: string;
  /** Варианты выбора направления (курса). */
  readonly courses: readonly string[];
}

export const LeadForm = ({ submitLabel, courses }: LeadFormProps): ReactElement => {
  const { state, fieldErrors, onSubmit, onChange, reset } = useLeadForm();

  if (state.status === 'success') {
    return <LeadSuccess actionLabel={LEAD_FORM_COPY.success.again} onAction={reset} />;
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
      <TextField name="name" type="text" error={fieldErrors.name} {...LEAD_FORM_COPY.name} />
      <TextField name="phone" type="text" error={fieldErrors.phone} {...LEAD_FORM_COPY.phone} />
      <TextField
        name="telegram"
        type="text"
        error={fieldErrors.telegram}
        {...LEAD_FORM_COPY.telegram}
      />
      <Select
        name="course"
        options={courses}
        error={fieldErrors.course}
        {...LEAD_FORM_COPY.course}
      />
      <TextArea name="comment" error={fieldErrors.comment} {...LEAD_FORM_COPY.comment} />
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
