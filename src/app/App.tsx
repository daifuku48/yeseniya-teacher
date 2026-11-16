import type { ReactElement } from 'react';
import {
  createFakeLeadGateway,
  createHttpLeadGateway,
  LeadGatewayProvider,
  type LeadGateway,
} from '@/features/lead-form';
import { LandingPage } from '@/features/landing';
import { parseConfig } from './config';

/**
 * Composition root: здесь выбираются реализации портов.
 * Заявки уходят в CRM-бекенд, если задан VITE_API_URL; иначе (только для разработки) — в фейк.
 * Production-сборка без VITE_API_URL невозможна — см. vite.config.ts.
 */
const createLeadGateway = (): LeadGateway => {
  const { apiUrl } = parseConfig(import.meta.env);
  return apiUrl ? createHttpLeadGateway({ apiUrl }) : createFakeLeadGateway();
};

const leadGateway = createLeadGateway();

export const App = (): ReactElement => (
  <LeadGatewayProvider gateway={leadGateway}>
    <LandingPage />
  </LeadGatewayProvider>
);
