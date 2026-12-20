import type { Lead } from '../domain/lead';

/** Текст уведомления о заявке для Telegram. Пустые необязательные поля опускаются. */
export const formatLeadMessage = (lead: Lead): string => {
  const lines = [
    '🆕 Нова заявка',
    `Ім’я: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Telegram: ${lead.telegram}`,
    lead.course ? `Курс: ${lead.course}` : null,
    lead.comment ? `Коментар: ${lead.comment}` : null,
  ];
  return lines.filter((line) => line !== null).join('\n');
};
