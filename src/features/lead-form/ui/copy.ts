/** Тексты интерфейса формы заявки. */
export const LEAD_FORM_COPY = {
  name: { label: 'Як тебе звати?', placeholder: 'Ім’я', autoComplete: 'name' },
  phone: {
    label: 'Номер телефону',
    placeholder: '+380 __ ___ __ __',
    autoComplete: 'tel',
    inputMode: 'tel',
  },
  telegram: { label: 'Нік в Telegram', placeholder: '@username', autoComplete: 'off' },
  course: { label: 'Який напрямок тебе цікавить?', placeholder: 'Обери групу…' },
  comment: { label: 'Щось додати? (необов’язково)', placeholder: '' },
  consent: 'Погоджуюсь з обробкою персональних даних',
  submitting: 'Надсилаємо…',
  deliveryError: 'Не вдалося надіслати заявку. Спробуйте ще раз трохи пізніше.',
  success: {
    title: 'Дякую! Заявку отримано',
    text: 'Я зв’яжусь з тобою протягом 24 годин 🖤',
    again: 'Надіслати ще одну заявку',
  },
} as const;
