import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { err, ok } from '@/shared';
import type { LeadGateway } from '../application/ports';
import { LEAD_ERRORS } from '../domain/lead';
import { LeadForm } from './LeadForm';
import { LeadGatewayProvider } from './LeadGatewayContext';

const renderForm = (gateway: LeadGateway) =>
  render(
    <LeadGatewayProvider gateway={gateway}>
      <LeadForm variant="full" submitLabel="Надіслати" />
    </LeadGatewayProvider>,
  );

const okGateway: LeadGateway = { send: () => Promise.resolve(ok(undefined)) };

const fillValidForm = async (user: ReturnType<typeof userEvent.setup>): Promise<void> => {
  await user.type(screen.getByLabelText('Ім’я'), 'Олена');
  await user.type(screen.getByLabelText('Телефон'), '+380 67 123 45 67');
  await user.click(screen.getByRole('checkbox'));
};

describe('LeadForm', () => {
  it('shows field errors when submitted empty', async () => {
    const user = userEvent.setup();
    renderForm(okGateway);

    await user.click(screen.getByRole('button', { name: 'Надіслати' }));

    expect(screen.getByText(LEAD_ERRORS.name)).toBeInTheDocument();
    expect(screen.getByText(LEAD_ERRORS.phone)).toBeInTheDocument();
    expect(screen.getByText(LEAD_ERRORS.consent)).toBeInTheDocument();
    expect(screen.getByLabelText('Ім’я')).toHaveAttribute('aria-invalid', 'true');
  });

  it('clears a field error as soon as the user edits that field', async () => {
    const user = userEvent.setup();
    renderForm(okGateway);

    await user.click(screen.getByRole('button', { name: 'Надіслати' }));
    await user.type(screen.getByLabelText('Ім’я'), 'О');

    expect(screen.queryByText(LEAD_ERRORS.name)).not.toBeInTheDocument();
    expect(screen.getByText(LEAD_ERRORS.phone)).toBeInTheDocument();
  });

  it('shows the success message after a valid submit', async () => {
    const user = userEvent.setup();
    renderForm(okGateway);

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Надіслати' }));

    expect(await screen.findByRole('status')).toBeInTheDocument();
  });

  it('shows an alert when delivery fails', async () => {
    const user = userEvent.setup();
    renderForm({ send: () => Promise.resolve(err({ kind: 'delivery' })) });

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Надіслати' }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
