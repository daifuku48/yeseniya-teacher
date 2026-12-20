import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { submitLead, type SubmitLeadError } from '../application/submitLead';
import { LEAD_FIELDS, type LeadField, type LeadFieldErrors } from '../domain/lead';
import { formDataToLeadInput } from './formDataToLeadInput';
import { useLeadGateway } from './LeadGatewayContext';

export type LeadFormState =
  | { readonly status: 'idle' }
  | { readonly status: 'submitting' }
  | { readonly status: 'success' }
  | { readonly status: 'invalid'; readonly fieldErrors: LeadFieldErrors }
  | { readonly status: 'failed' };

const toErrorState = (error: SubmitLeadError): LeadFormState => {
  switch (error.kind) {
    case 'validation':
      return { status: 'invalid', fieldErrors: error.fieldErrors };
    case 'delivery':
      return { status: 'failed' };
    default: {
      const unreachable: never = error;
      return unreachable;
    }
  }
};

const isLeadField = (name: string): name is LeadField =>
  LEAD_FIELDS.some((field) => field === name);

/** Убирает ошибку поля, как только пользователь начал его исправлять. */
const clearFieldError = (state: LeadFormState, field: LeadField): LeadFormState => {
  if (state.status !== 'invalid' || !state.fieldErrors[field]) return state;
  const fieldErrors: LeadFieldErrors = Object.fromEntries(
    Object.entries(state.fieldErrors).filter(([key]) => key !== field),
  );
  return { status: 'invalid', fieldErrors };
};

export interface UseLeadFormResult {
  readonly state: LeadFormState;
  readonly fieldErrors: LeadFieldErrors;
  readonly onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  readonly onChange: (event: ChangeEvent<HTMLFormElement>) => void;
  readonly reset: () => void;
}

export const useLeadForm = (): UseLeadFormResult => {
  const gateway = useLeadGateway();
  const [state, setState] = useState<LeadFormState>({ status: 'idle' });

  const submit = async (form: HTMLFormElement): Promise<void> => {
    setState({ status: 'submitting' });
    const result = await submitLead(formDataToLeadInput(new FormData(form)), gateway);
    if (!result.ok) {
      setState(toErrorState(result.error));
      return;
    }
    form.reset();
    setState({ status: 'success' });
  };

  return {
    state,
    fieldErrors: state.status === 'invalid' ? state.fieldErrors : {},
    onSubmit: (event) => {
      event.preventDefault();
      void submit(event.currentTarget);
    },
    onChange: (event) => {
      const { target } = event;
      const isField =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement;
      if (!isField) return;
      const { name } = target;
      if (isLeadField(name)) setState((current) => clearFieldError(current, name));
    },
    reset: () => {
      setState({ status: 'idle' });
    },
  };
};
