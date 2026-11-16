import { z } from 'zod';

const EnvSchema = z.object({
  /** Базовый URL CRM-бекенда. Пустое значение = не задан. */
  VITE_API_URL: z
    .union([z.literal(''), z.url()])
    .optional()
    .transform((value) => (value === '' ? undefined : value)),
});

export interface AppConfig {
  readonly apiUrl: string | undefined;
}

/** Читает и валидирует env на старте (fail fast): кривой URL — ошибка сразу, а не при отправке формы. */
export const parseConfig = (env: Record<string, unknown>): AppConfig => {
  const parsed = EnvSchema.safeParse(env);
  if (!parsed.success) {
    throw new Error(`Invalid environment: ${z.prettifyError(parsed.error)}`);
  }
  return { apiUrl: parsed.data.VITE_API_URL };
};
