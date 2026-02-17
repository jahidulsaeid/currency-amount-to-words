import { toWords } from 'number-to-words';

import type { CurrencyConfig } from './types';

/**
 * Capitalise the first letter of every word in a string.
 *
 * @example capitalise("one hundred") → "One Hundred"
 */
function capitalise(text: string): string {
  return text.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Convert an integer into capitalised English words.
 *
 * Delegates to `number-to-words` and then title-cases the result.
 *
 * @param n - A non-negative integer.
 * @returns Capitalised English words (e.g. "Twenty-Five").
 */
function integerToWords(n: number): string {
  return capitalise(toWords(n));
}

/**
 * Select the correct singular / plural unit label.
 *
 * @param value    - The numeric value to check.
 * @param singular - Label when value === 1.
 * @param plural   - Label when value !== 1.
 */
function pluralise(value: number, singular: string, plural: string): string {
  return value === 1 ? singular : plural;
}

/**
 * Format a validated, positive (or zero) amount into currency words.
 *
 * This is the pure formatting logic, separated from validation so it
 * can be tested and reasoned about independently.
 *
 * @param majorAmount - The whole-number part of the amount (≥ 0).
 * @param minorAmount - The fractional part as an integer in 0–99 (≥ 0).
 * @param config      - Currency configuration for labels.
 * @returns The formatted string, e.g. "Twenty-Five Ghana Cedis and Thirty Pesewas".
 */
export function formatCurrencyWords(
  majorAmount: number,
  minorAmount: number,
  config: CurrencyConfig,
): string {
  const { major, majorPlural, minor, minorPlural } = config;

  // Both parts are zero → "Zero <major plural>"
  if (majorAmount === 0 && minorAmount === 0) {
    return `Zero ${majorPlural}`;
  }

  // Only minor part → "<minor words> <minor unit>"
  if (majorAmount === 0) {
    const minorWords = integerToWords(minorAmount);
    const minorUnit = pluralise(minorAmount, minor, minorPlural);
    return `${minorWords} ${minorUnit}`;
  }

  // Only major part → "<major words> <major unit>"
  if (minorAmount === 0) {
    const majorWords = integerToWords(majorAmount);
    const majorUnit = pluralise(majorAmount, major, majorPlural);
    return `${majorWords} ${majorUnit}`;
  }

  // Both parts present → "<major words> <major unit> and <minor words> <minor unit>"
  const majorWords = integerToWords(majorAmount);
  const majorUnit = pluralise(majorAmount, major, majorPlural);
  const minorWords = integerToWords(minorAmount);
  const minorUnit = pluralise(minorAmount, minor, minorPlural);

  return `${majorWords} ${majorUnit} and ${minorWords} ${minorUnit}`;
}
