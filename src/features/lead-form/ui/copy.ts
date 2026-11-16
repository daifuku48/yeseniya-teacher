/** Тексты интерфейса формы заявки. */
export const LEAD_FORM_COPY = {
  fields: {
    name: { label: 'Ім’я', placeholder: 'Lorem ipsum', autoComplete: 'name', type: 'text' },
    phone: {
      label: 'Телефон',
      placeholder: '+380 __ ___ __ __',
      autoComplete: 'tel',
      type: 'tel',
      inputMode: 'tel',
    },
    email: {
      label: 'E-mail',
      placeholder: 'lorem@ipsum.com',
      autoComplete: 'email',
      type: 'email',
    },
  },
  comment: { label: 'Коментар', placeholder: 'Lorem ipsum dolor sit amet…' },
  consent: 'Погоджуюсь з обробкою персональних даних',
  submitting: 'Надсилаємо…',
  deliveryError: 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.',
  success: {
    title: 'Lorem ipsum dolor!',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.',
    again: 'Надіслати ще одну заявку',
  },
  callback: {
    title: 'Lorem ipsum dolor sit',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat.',
    submit: 'Передзвоніть мені',
    back: 'Повернутися на сайт',
  },
} as const;
