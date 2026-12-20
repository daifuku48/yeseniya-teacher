import type { ReactElement } from 'react';
import {
  createFakeLeadGateway,
  createHttpLeadGateway,
  createTelegramLeadGateway,
  LeadGatewayProvider,
  type LeadGateway,
} from '@/features/lead-form';
import { LandingPage } from '@/features/landing';
import { parseConfig } from './config';

/**
 * Composition root: здесь выбираются реализации портов.
 * Заявки уходят в CRM-бекенд, если задан VITE_API_URL, иначе напрямую в Telegram-бота,
 * если заданы VITE_TELEGRAM_*; иначе (только для разработки) — в фейк.
 * Production-сборка без VITE_API_URL и VITE_TELEGRAM_* невозможна — см. vite.config.ts.
 */
const createLeadGateway = (): LeadGateway => {
  const { apiUrl, telegram } = parseConfig(import.meta.env);
  if (apiUrl) return createHttpLeadGateway({ apiUrl });
  if (telegram) return createTelegramLeadGateway(telegram);
  return createFakeLeadGateway();
};

const leadGateway = createLeadGateway();

export const App = (): ReactElement => (
  <LeadGatewayProvider gateway={leadGateway}>
    <LandingPage />
  </LeadGatewayProvider>
);
