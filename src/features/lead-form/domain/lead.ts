import { z } from 'zod';
import { err, ok, type Result } from '@/shared';

const MIN_PHONE_DIGITS = 10;
const MAX_PHONE_DIGITS = 15;
const PHONE_CHARS = /^\+?[\d\s()-]+$/;

const isValidPhone = (value: string): boolean => {
  const digits = value.replace(/\D/g, '').length;
  return PHONE_CHARS.test(value) && digits >= MIN_PHONE_DIGITS && digits <= MAX_PHONE_DIGITS;
};

export const LEAD_ERRORS = {
  name: 'Вкажіть ім’я (мінімум 2 символи)',
  phone: 'Вкажіть коректний номер телефону',
  email: 'Вкажіть коректний e-mail',
  comment: 'Коментар задовгий (максимум 1000 символів)',
  consent: 'Потрібна ваша згода на обробку даних',
} as const;

export const LeadSchema = z.object({
  name: z.string().trim().min(2, LEAD_ERRORS.name),
  phone: z.string().trim().refine(isValidPhone, LEAD_ERRORS.phone),
  email: z.union([z.literal(''), z.email(LEAD_ERRORS.email)]).optional(),
  comment: z.string().trim().max(1000, LEAD_ERRORS.comment).optional(),
  consent: z.literal(true, { error: LEAD_ERRORS.consent }),
});

export type Lead = z.infer<typeof LeadSchema>;

export const LEAD_FIELDS = ['name', 'phone', 'email', 'comment', 'consent'] as const;
export type LeadField = (typeof LEAD_FIELDS)[number];
export type LeadFieldErrors = Partial<Record<LeadField, string>>;

const isLeadField = (key: unknown): key is LeadField => LEAD_FIELDS.some((field) => field === key);

/** Проверяет сырые данные формы. Возвращает заявку или ошибки по полям (первая на поле). */
export const validateLead = (input: unknown): Result<Lead, LeadFieldErrors> => {
  const parsed = LeadSchema.safeParse(input);
  if (parsed.success) return ok(parsed.data);

  const fieldErrors: LeadFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const [field] = issue.path;
    if (isLeadField(field) && !fieldErrors[field]) fieldErrors[field] = issue.message;
  }
  return err(fieldErrors);
};
