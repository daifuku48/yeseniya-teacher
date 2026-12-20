import type { SectionHeadingContent } from '@/shared';

export interface Link {
  readonly label: string;
  readonly href: string;
}

/** Короткий пункт с эмодзи-иконкой, заголовком и пояснением. */
export interface Fact {
  readonly emoji: string;
  readonly title: string;
  readonly text: string;
}

export interface Course {
  readonly emoji: string;
  readonly title: string;
  readonly text: string;
  readonly levels: string;
}

export interface LandingContent {
  readonly brand: { readonly name: string; readonly handle: string };
  readonly nav: readonly Link[];
  readonly cta: Link;
  readonly hero: {
    readonly firstName: string;
    readonly lastName: string;
    readonly tagline: string;
    readonly description: string;
    readonly facts: readonly Fact[];
    readonly primaryCta: Link;
    readonly secondaryCta: Link;
    readonly photo: { readonly src: string; readonly alt: string };
  };
  readonly about: {
    readonly heading: SectionHeadingContent;
    readonly paragraphs: readonly string[];
    readonly facts: readonly Fact[];
  };
  readonly groups: {
    readonly heading: SectionHeadingContent;
    readonly price: { readonly amount: string; readonly caption: string };
    readonly format: readonly { readonly value: string; readonly caption: string }[];
    readonly courses: readonly Course[];
    readonly undecided: { readonly title: string; readonly text: string; readonly cta: Link };
  };
  readonly process: {
    readonly heading: SectionHeadingContent;
    readonly steps: readonly { readonly title: string; readonly text: string }[];
    readonly cta: Link;
  };
  readonly contact: {
    readonly heading: SectionHeadingContent;
    readonly submit: string;
    /** Вариант выбора для тех, кто ещё не определился с курсом. */
    readonly undecidedOption: string;
  };
  readonly footer: { readonly copyright: string };
}
