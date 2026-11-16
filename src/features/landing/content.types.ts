import type { IconName, SectionHeadingContent } from '@/shared';

export interface Link {
  readonly label: string;
  readonly href: string;
}

export interface LandingContent {
  readonly brand: { readonly name: string; readonly tagline: string };
  readonly nav: readonly Link[];
  readonly cta: string;
  readonly hero: {
    readonly badge: string;
    readonly title: string;
    readonly accent: string;
    readonly subtitle: string;
    readonly primaryCta: string;
    readonly secondaryCta: Link;
    readonly trust: string;
    readonly imageCaption: string;
  };
  readonly stats: readonly { readonly value: string; readonly caption: string }[];
  readonly about: {
    readonly heading: SectionHeadingContent;
    readonly paragraphs: readonly string[];
    readonly highlights: readonly string[];
    readonly imageCaption: string;
  };
  readonly benefits: {
    readonly heading: SectionHeadingContent;
    readonly items: readonly { readonly title: string; readonly text: string }[];
  };
  readonly gallery: { readonly heading: SectionHeadingContent; readonly images: readonly string[] };
  readonly prices: {
    readonly heading: SectionHeadingContent;
    readonly plans: readonly {
      readonly name: string;
      readonly price: string;
      readonly text: string;
      readonly features: readonly string[];
      readonly featured?: boolean;
    }[];
  };
  readonly reviews: {
    readonly heading: SectionHeadingContent;
    readonly items: readonly {
      readonly quote: string;
      readonly name: string;
      readonly role: string;
    }[];
  };
  readonly faq: {
    readonly heading: SectionHeadingContent;
    readonly items: readonly { readonly question: string; readonly answer: string }[];
  };
  readonly contact: {
    readonly heading: SectionHeadingContent;
    readonly formTitle: string;
    readonly submit: string;
    readonly channels: readonly (Link & { readonly icon: IconName })[];
  };
  readonly footer: {
    readonly columns: readonly { readonly title: string; readonly links: readonly Link[] }[];
    readonly copyright: string;
    readonly privacy: Link;
  };
}
