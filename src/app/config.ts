import { z } from 'zod';

const emptyToUndefined = (value: string | undefined): string | undefined =>
  value === '' ? undefined : value;

const EnvSchema = z
  .object({
    /** Базовый URL CRM-бекенда. Пустое значение = не задан. */
    VITE_API_URL: z
      .union([z.literal(''), z.url()])
      .optional()
      .transform(emptyToUndefined),
    /** Токен и чат Telegram-бота для отправки заявок без бекенда. Задаются только вместе. */
    VITE_TELEGRAM_BOT_TOKEN: z.string().optional().transform(emptyToUndefined),
    VITE_TELEGRAM_CHAT_ID: z.string().optional().transform(emptyToUndefined),
  })
  .refine(
    (env) =>
      (env.VITE_TELEGRAM_BOT_TOKEN === undefined) === (env.VITE_TELEGRAM_CHAT_ID === undefined),
    { message: 'Set VITE_TELEGRAM_BOT_TOKEN and VITE_TELEGRAM_CHAT_ID together' },
  );

export interface TelegramConfig {
  readonly botToken: string;
  readonly chatId: string;
}

export interface AppConfig {
  readonly apiUrl: string | undefined;
  readonly telegram: TelegramConfig | undefined;
}

/** Читает и валидирует env на старте (fail fast): кривой URL — ошибка сразу, а не при отправке формы. */
export const parseConfig = (env: Record<string, unknown>): AppConfig => {
  const parsed = EnvSchema.safeParse(env);
  if (!parsed.success) {
    throw new Error(`Invalid environment: ${z.prettifyError(parsed.error)}`);
  }
  const { VITE_API_URL, VITE_TELEGRAM_BOT_TOKEN, VITE_TELEGRAM_CHAT_ID } = parsed.data;
  const telegram =
    VITE_TELEGRAM_BOT_TOKEN !== undefined && VITE_TELEGRAM_CHAT_ID !== undefined
      ? { botToken: VITE_TELEGRAM_BOT_TOKEN, chatId: VITE_TELEGRAM_CHAT_ID }
      : undefined;
  return { apiUrl: VITE_API_URL, telegram };
};
