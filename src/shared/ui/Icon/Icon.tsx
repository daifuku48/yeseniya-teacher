import type { ReactElement, SVGProps } from 'react';

const STROKE = {
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Набор иконок. Новую иконку добавляем сюда — компоненты, которые её используют, не меняются. */
const ICONS = {
  check: <path d="M6.5 12.5l3.5 3.5 7.5-8" {...STROKE} strokeWidth={2.2} />,
  close: <path d="M6 6l12 12M18 6L6 18" {...STROKE} />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" {...STROKE} />,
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
