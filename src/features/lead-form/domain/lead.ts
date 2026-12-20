import { z } from 'zod';
import { err, ok, type Result } from '@/shared';

const MIN_PHONE_DIGITS = 10;
const MAX_PHONE_DIGITS = 15;
const PHONE_CHARS = /^\+?[\d\s()-]+$/;
const MIN_TELEGRAM_LENGTH = 2;
const MAX_COURSE_LENGTH = 100;
const MAX_TELEGRAM_LENGTH = 100;

const isValidPhone = (value: string): boolean => {
  const digits = value.replace(/\D/g, '').length;
  return PHONE_CHARS.test(value) && digits >= MIN_PHONE_DIGITS && digits <= MAX_PHONE_DIGITS;
};

export const LEAD_ERRORS = {
  name: 'Вкажіть ім’я (мінімум 2 символи)',
  phone: 'Вкажіть коректний номер телефону',
  telegram: 'Вкажіть нік в Telegram',
  course: 'Назва напрямку задовга',
  comment: 'Коментар задовгий (максимум 1000 символів)',
  consent: 'Потрібна ваша згода на обробку даних',
} as const;

export const LeadSchema = z.object({
  name: z.string().trim().min(2, LEAD_ERRORS.name),
  phone: z.string().trim().refine(isValidPhone, LEAD_ERRORS.phone),
  telegram: z
    .string()
    .trim()
    .min(MIN_TELEGRAM_LENGTH, LEAD_ERRORS.telegram)
    .max(MAX_TELEGRAM_LENGTH, LEAD_ERRORS.telegram),
  course: z.string().trim().max(MAX_COURSE_LENGTH, LEAD_ERRORS.course).optional(),
  comment: z.string().trim().max(1000, LEAD_ERRORS.comment).optional(),
  consent: z.literal(true, { error: LEAD_ERRORS.consent }),
});

export type Lead = z.infer<typeof LeadSchema>;

export const LEAD_FIELDS = ['name', 'phone', 'telegram', 'course', 'comment', 'consent'] as const;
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
