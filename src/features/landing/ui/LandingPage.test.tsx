import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { createFakeLeadGateway, LeadGatewayProvider } from '@/features/lead-form';
import { LANDING_CONTENT } from '../content';
import { LandingPage } from './LandingPage';

const renderPage = () =>
  render(
    <LeadGatewayProvider gateway={createFakeLeadGateway({ delayMs: 0 })}>
      <LandingPage />
    </LeadGatewayProvider>,
  );

describe('LandingPage', () => {
  it('renders a single h1 and every navigation target', () => {
    const { container } = renderPage();

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    for (const link of LANDING_CONTENT.nav) {
      expect(container.querySelector(link.href)).not.toBeNull();
    }
  });

  it('renders the lead form in the contact section', () => {
    const { container } = renderPage();

    const contact = container.querySelector<HTMLElement>('#contact');
    expect(contact).not.toBeNull();
    if (!contact) return;
    expect(
      within(contact).getByRole('button', { name: LANDING_CONTENT.contact.submit }),
    ).toBeInTheDocument();
  });

  it('offers every course, including A2, as a form option', () => {
    renderPage();

    const select = screen.getByLabelText('Який напрямок тебе цікавить?');
    for (const course of LANDING_CONTENT.groups.courses) {
      expect(within(select).getByRole('option', { name: course.title })).toBeInTheDocument();
    }
    expect(within(select).getByRole('option', { name: 'A2 — Загальний курс' })).toBeInTheDocument();
  });
});
