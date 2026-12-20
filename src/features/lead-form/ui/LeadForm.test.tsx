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
      <LeadForm submitLabel="Надіслати" courses={['A2', 'B1']} />
    </LeadGatewayProvider>,
  );

const okGateway: LeadGateway = { send: () => Promise.resolve(ok(undefined)) };

const fillValidForm = async (user: ReturnType<typeof userEvent.setup>): Promise<void> => {
  await user.type(screen.getByLabelText('Як тебе звати?'), 'Олена');
  await user.type(screen.getByLabelText('Номер телефону'), '+380 67 123 45 67');
  await user.type(screen.getByLabelText('Нік в Telegram'), '@olena_tg');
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
    expect(screen.getByLabelText('Як тебе звати?')).toHaveAttribute('aria-invalid', 'true');
  });

  it('clears a field error as soon as the user edits that field', async () => {
    const user = userEvent.setup();
    renderForm(okGateway);

    await user.click(screen.getByRole('button', { name: 'Надіслати' }));
    await user.type(screen.getByLabelText('Як тебе звати?'), 'О');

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

  it('sends the chosen course to the gateway', async () => {
    const user = userEvent.setup();
    const sent: unknown[] = [];
    renderForm({
      send: (lead) => {
        sent.push(lead);
        return Promise.resolve(ok(undefined));
      },
    });

    await fillValidForm(user);
    await user.selectOptions(screen.getByLabelText('Який напрямок тебе цікавить?'), 'A2');
    await user.click(screen.getByRole('button', { name: 'Надіслати' }));

    await screen.findByRole('status');
    expect(sent).toEqual([
      expect.objectContaining({ phone: '+380 67 123 45 67', telegram: '@olena_tg', course: 'A2' }),
    ]);
  });

  it('shows an alert when delivery fails', async () => {
    const user = userEvent.setup();
    renderForm({ send: () => Promise.resolve(err({ kind: 'delivery' })) });

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Надіслати' }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
