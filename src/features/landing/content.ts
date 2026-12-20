import heroPhoto from './assets/hero.jpg';
import type { LandingContent, Link } from './content.types';

/**
 * Весь контент лендинга в одном месте. Тексты — временные: заменить на настоящие.
 * Чтобы заполнить сайт реальными данными, достаточно поменять этот файл.
 */
const NAV: readonly Link[] = [
  { label: 'Про мене', href: '#about' },
  { label: 'Групи', href: '#groups' },
  { label: 'Як це працює', href: '#process' },
  { label: 'Контакти', href: '#contact' },
];

const SIGN_UP: Link = { label: 'Записатись →', href: '#contact' };

export const LANDING_CONTENT: LandingContent = {
  brand: { name: 'YESYA', handle: '@your_handle' },
  nav: NAV,
  cta: SIGN_UP,
  hero: {
    firstName: 'ЄСЕНІЯ',
    lastName: 'ВЧИТЕЛЬКА',
    tagline: 'Викладачка німецької мови 🇩🇪',
    description: 'Пояснюю складне — просто. Тільки те, що справді потрібно знати.',
    facts: [
      { emoji: '🎓', title: '2 роки', text: 'досвіду викладання німецької' },
      { emoji: '🏆', title: 'Іспити ÖIF', text: 'довела багатьох учнів до здачі рівнів A1–B2' },
    ],
    primaryCta: { label: 'Групи навчання', href: '#groups' },
    secondaryCta: SIGN_UP,
    photo: { src: heroPhoto, alt: 'Єсенія, викладачка німецької' },
  },
  about: {
    heading: { overline: 'Хто я', title: 'Привіт, я Єсенія', accent: 'Єсенія' },
    paragraphs: [
      'Я викладаю німецьку мову вже 2 роки. Допомагаю з нуля дійти до впевненої мови та підготуватися до іспитів.',
      'Багато моїх учнів успішно склали іспити ÖIF рівнів A1–B2.',
    ],
    facts: [
      { emoji: '🇩🇪', title: 'Німецька мова', text: 'Викладаю 2 роки' },
      { emoji: '🏆', title: 'Іспити ÖIF', text: 'Рівні A1–B2' },
    ],
  },
  groups: {
    heading: {
      overline: 'Навчання',
      title: 'Групи навчання',
      accent: 'навчання',
      subtitle: 'Малі групи — живе спілкування, реальний прогрес',
    },
    price: { amount: '000 €', caption: 'за курс · 12 уроків' },
    format: [
      { value: '1,5 год', caption: 'кожен урок' },
      { value: '2 рази', caption: 'на тиждень' },
      { value: '6 осіб', caption: 'у групі' },
      { value: 'Zoom', caption: 'онлайн' },
    ],
    courses: [
      {
        emoji: '📒',
        title: 'A1 — Загальний курс',
        levels: 'A1',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      },
      {
        emoji: '📕',
        title: 'A2 — Загальний курс',
        levels: 'A2',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      },
      {
        emoji: '📘',
        title: 'B1 — Загальний курс',
        levels: 'B1',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      },
      {
        emoji: '📗',
        title: 'B2 — Загальний курс',
        levels: 'B2',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      },
      {
        emoji: '🎯',
        title: 'Підготовка до ÖIF',
        levels: 'A1 · A2 · B1 · B2',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      },
      {
        emoji: '👤',
        title: 'Індивідуальні заняття',
        levels: 'A1 · A2 · B1 · B2',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      },
    ],
    undecided: {
      title: 'Не знаєш який?',
      text: 'Запишись на безкоштовну міні-зустріч у Zoom — познайомимось і підберемо курс.',
      cta: { label: 'Записатись', href: '#contact' },
    },
  },
  process: {
    heading: { overline: 'Як це працює', title: 'Як ми починаємо', accent: 'починаємо' },
    steps: [
      {
        title: 'Безкоштовна міні-зустріч',
        text: '15 хвилин у Zoom — знайомимось і відповідаю на всі питання. Без тиску.',
      },
      {
        title: 'Безкоштовний пробний урок',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
      },
      {
        title: 'Приймаєш рішення',
        text: 'Тільки після пробного уроку вирішуєш — продовжуємо чи ні.',
      },
    ],
    cta: { label: 'Записатись', href: '#contact' },
  },
  contact: {
    heading: {
      overline: 'Запис',
      title: 'Залиш контакт',
      accent: 'контакт',
      subtitle:
        'Залиш номер телефону і нік в Telegram — і я сама напишу тобі. Жодного спаму, тільки по справі.',
    },
    submit: 'Надіслати заявку →',
    undecidedOption: 'Не знаю — хочу порадитись',
  },
  footer: { copyright: '© 2026 YESYA' },
};
