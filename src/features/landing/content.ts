import type { LandingContent, Link } from './content.types';

/**
 * Весь контент лендинга в одном месте. Сейчас — Lorem Ipsum.
 * Чтобы заполнить сайт реальными данными, достаточно поменять этот файл.
 */
const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.';
const LOREM_LONG =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.';

const NAV: readonly Link[] = [
  { label: 'Про мене', href: '#about' },
  { label: 'Переваги', href: '#benefits' },
  { label: 'Ціни', href: '#prices' },
  { label: 'Відгуки', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Контакти', href: '#contact' },
];

const PHONE: Link = { label: '+380 00 000 00 00', href: 'tel:+380000000000' };
const EMAIL: Link = { label: 'lorem@ipsum.com', href: 'mailto:lorem@ipsum.com' };
const ADDRESS: Link = { label: 'Lorem, vul. Ipsum 0', href: '#contact' };

export const LANDING_CONTENT: LandingContent = {
  brand: {
    name: 'LOREM STUDIO',
    tagline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  nav: NAV,
  cta: 'Записатися',
  hero: {
    badge: 'Lorem ipsum dolor sit amet',
    title: 'Lorem ipsum dolor sit amet consectetur',
    accent: 'dolor sit amet',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    primaryCta: 'Записатися на заняття',
    secondaryCta: { label: 'Дізнатися більше', href: '#about' },
    trust: 'Lorem ipsum 500+ dolor sit',
    imageCaption: 'Фото героїні',
  },
  stats: [
    { value: '10+', caption: 'Lorem ipsum dolor' },
    { value: '500+', caption: 'Lorem ipsum dolor sit' },
    { value: '3', caption: 'Lorem ipsum amet' },
    { value: '98%', caption: 'Lorem ipsum consectetur' },
  ],
  about: {
    heading: { overline: 'Про мене', title: 'Lorem ipsum dolor sit amet', accent: 'sit amet' },
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.',
      'Cras mattis consectetur purus sit amet fermentum. Maecenas sed diam eget risus varius blandit sit amet non magna.',
    ],
    highlights: [
      'Lorem ipsum dolor sit amet',
      'Consectetur adipiscing elit',
      'Sed do eiusmod tempor',
    ],
    imageCaption: 'Фото',
  },
  benefits: {
    heading: {
      overline: 'Переваги',
      title: 'Lorem ipsum dolor sit amet',
      accent: 'dolor sit',
      subtitle: LOREM,
    },
    items: [
      'Lorem ipsum dolor',
      'Consectetur elit',
      'Sed do eiusmod',
      'Tempor incididunt',
      'Ut labore et dolore',
      'Magna aliqua',
    ].map((title) => ({ title, text: LOREM })),
  },
  gallery: {
    heading: { overline: 'Галерея', title: 'Lorem ipsum dolor sit', accent: 'dolor sit' },
    images: ['Фото 1', 'Фото 2', 'Фото 3', 'Фото 4', 'Фото 5'],
  },
  prices: {
    heading: {
      overline: 'Ціни',
      title: 'Lorem ipsum dolor sit amet',
      accent: 'sit amet',
      subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    plans: [
      { name: 'Lorem', featured: false },
      { name: 'Ipsum dolor', featured: true },
      { name: 'Sit amet', featured: false },
    ].map((plan) => ({
      ...plan,
      price: '0 000 ₴',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      features: ['Lorem ipsum dolor sit', 'Lorem ipsum dolor sit', 'Lorem ipsum dolor sit'],
    })),
  },
  reviews: {
    heading: { overline: 'Відгуки', title: 'Lorem ipsum dolor sit', accent: 'ipsum' },
    items: ['Lorem Ipsum', 'Dolor Sit', 'Amet Consectetur'].map((name) => ({
      name,
      role: 'Lorem ipsum',
      quote:
        '«Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.»',
    })),
  },
  faq: {
    heading: { overline: 'FAQ', title: 'Lorem ipsum dolor sit amet?', accent: 'dolor sit' },
    items: Array.from({ length: 5 }, () => ({
      question: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
      answer: LOREM_LONG,
    })),
  },
  contact: {
    heading: {
      overline: 'Запис',
      title: 'Lorem ipsum dolor sit amet consectetur',
      subtitle:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.',
    },
    formTitle: 'Lorem ipsum dolor',
    submit: 'Надіслати заявку',
    channels: [
      { ...PHONE, icon: 'phone' },
      { ...EMAIL, icon: 'mail' },
      { ...ADDRESS, icon: 'pin' },
    ],
  },
  footer: {
    columns: [
      { title: 'Навігація', links: NAV.slice(0, 4) },
      { title: 'Контакти', links: [PHONE, EMAIL, ADDRESS] },
      {
        title: 'Соцмережі',
        links: ['Instagram', 'Telegram', 'TikTok'].map((label) => ({ label, href: '#' })),
      },
    ],
    copyright: '© 2026 Lorem Studio',
    privacy: { label: 'Політика конфіденційності', href: '#' },
  },
};
