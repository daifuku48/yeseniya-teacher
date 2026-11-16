import type { ReactElement } from 'react';
import { createFakeLeadGateway, LeadGatewayProvider } from '@/features/lead-form';
import { LandingPage } from '@/features/landing';

/**
 * Composition root: здесь выбираются реализации портов.
 * Когда появится реальный канал доставки заявок — заменить createFakeLeadGateway.
 */
const leadGateway = createFakeLeadGateway();

export const App = (): ReactElement => (
  <LeadGatewayProvider gateway={leadGateway}>
    <LandingPage />
  </LeadGatewayProvider>
);
