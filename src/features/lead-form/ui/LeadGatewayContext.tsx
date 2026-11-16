import { createContext, useContext, type ReactElement, type ReactNode } from 'react';
import type { LeadGateway } from '../application/ports';

const LeadGatewayContext = createContext<LeadGateway | null>(null);

interface LeadGatewayProviderProps {
  readonly gateway: LeadGateway;
  readonly children: ReactNode;
}

/** Внедрение реализации LeadGateway. Подключается в composition root (src/app). */
export const LeadGatewayProvider = ({
  gateway,
  children,
}: LeadGatewayProviderProps): ReactElement => (
  <LeadGatewayContext value={gateway}>{children}</LeadGatewayContext>
);

export const useLeadGateway = (): LeadGateway => {
  const gateway = useContext(LeadGatewayContext);
  if (!gateway) throw new Error('useLeadGateway must be used inside <LeadGatewayProvider>');
  return gateway;
};
