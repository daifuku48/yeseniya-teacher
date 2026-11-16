import { err, ok, type Result } from '@/shared';
import { validateLead, type Lead, type LeadFieldErrors } from '../domain/lead';
import type { LeadDeliveryError, LeadGateway } from './ports';

export type SubmitLeadError =
  { readonly kind: 'validation'; readonly fieldErrors: LeadFieldErrors } | LeadDeliveryError;

/** Use case: проверить заявку и передать её в канал доставки. */
export const submitLead = async (
  input: unknown,
  gateway: LeadGateway,
): Promise<Result<Lead, SubmitLeadError>> => {
  const validation = validateLead(input);
  if (!validation.ok) return err({ kind: 'validation', fieldErrors: validation.error });

  const delivery = await gateway.send(validation.value);
  if (!delivery.ok) return err(delivery.error);

  return ok(validation.value);
};
