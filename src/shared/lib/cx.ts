type ClassValue = string | false | null | undefined;

/** Склеивает CSS-классы, пропуская пустые значения. */
export const cx = (...classes: readonly ClassValue[]): string =>
  classes.filter((value): value is string => Boolean(value)).join(' ');
