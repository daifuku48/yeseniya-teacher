import type { ReactElement, SVGProps } from 'react';

const STROKE = {
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Набор иконок. Новую иконку добавляем сюда — компоненты, которые её используют, не меняются. */
const ICONS = {
  sparkle: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" {...STROKE} />
      <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16z" fill="currentColor" />
    </>
  ),
  check: <path d="M6.5 12.5l3.5 3.5 7.5-8" {...STROKE} strokeWidth={2.2} />,
  chevronDown: <path d="M6 9l6 6 6-6" {...STROKE} strokeWidth={2} />,
  close: <path d="M6 6l12 12M18 6L6 18" {...STROKE} />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" {...STROKE} />,
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" {...STROKE} />
      <circle cx="9" cy="10" r="2" {...STROKE} />
      <path d="M21 16l-5-5-8 9" {...STROKE} />
    </>
  ),
  phone: (
    <path
      d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"
      {...STROKE}
    />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" {...STROKE} />
      <path d="M3 7l9 6 9-6" {...STROKE} />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" {...STROKE} />
      <circle cx="12" cy="9.5" r="2.5" {...STROKE} />
    </>
  ),
  star: (
    <path
      d="M12 3l2.7 5.6 6.1.7-4.5 4.2 1.2 6.1L12 16.6l-5.5 3 1.2-6.1-4.5-4.2 6.1-.7L12 3z"
      fill="currentColor"
    />
  ),
} satisfies Record<string, ReactElement>;

export type IconName = keyof typeof ICONS;

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  readonly name: IconName;
  readonly size?: number;
};

export const Icon = ({ name, size = 24, ...rest }: IconProps): ReactElement => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
    {ICONS[name]}
  </svg>
);
