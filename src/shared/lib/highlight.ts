export interface TextPart {
  readonly text: string;
  readonly isAccent: boolean;
}

/** Делит текст на части, помечая первое вхождение `accent` для визуального выделения. */
export const splitByAccent = (text: string, accent?: string): readonly TextPart[] => {
  const index = accent ? text.indexOf(accent) : -1;
  if (!accent || index === -1) return [{ text, isAccent: false }];

  const end = index + accent.length;
  return [
    { text: text.slice(0, index), isAccent: false },
    { text: accent, isAccent: true },
    { text: text.slice(end), isAccent: false },
  ].filter((part) => part.text.length > 0);
};
