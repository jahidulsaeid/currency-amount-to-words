/**
 * @module currency-amount-to-words
 *
 * Convert numeric currency amounts into human-readable English words
 * with country-specific major / minor unit labels.
 *
 * @example
 * ```ts
 * import { amountToWords } from 'currency-amount-to-words';
 *
 * amountToWords(25.30, 'GHS');
 * // → "Twenty-Five Ghana Cedis and Thirty Pesewas"
 * ```
 */

import type { CurrencyCode } from './types';
import { getCurrencyConfig, registerCurrency, getRegisteredCurrencies } from './currencyConfig';
import { formatCurrencyWords } from './formatter';

// ────────────────────────────────────────────────────────────────────
// Validation helpers
// ────────────────────────────────────────────────────────────────────

/**
 * Validate the raw `amount` argument.
 *
 * @throws {TypeError} If the value is not a finite number.
 */
function validateAmount(amount: unknown): asserts amount is number {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    throw new TypeError(
      `"amount" must be a finite number. Received: ${String(amount)} (${typeof amount}).`,
    );
  }
}

/**
 * Validate the raw `currency` argument.
 *
 * @throws {TypeError} If the value is not a non-empty string.
 */
function validateCurrency(currency: unknown): asserts currency is string {
  if (typeof currency !== 'string' || currency.length === 0) {
    throw new TypeError(
      `"currency" must be a non-empty string. Received: ${String(currency)} (${typeof currency}).`,
    );
  }
}

// ────────────────────────────────────────────────────────────────────
// Decomposition helper
// ────────────────────────────────────────────────────────────────────

/**
 * Split an absolute amount into its major and minor (2-dp) integer parts.
 *
 * Uses string-based rounding to avoid floating-point drift
 * (e.g. `1.1 * 100 === 110.00000000000001`).
 *
 * @param absAmount - A non-negative number.
 * @returns `[major, minor]` where both are non-negative integers.
 */
function decompose(absAmount: number): [major: number, minor: number] {
  // Round to 2 decimal places via string to dodge IEEE 754 quirks.
  const rounded = Number(absAmount.toFixed(2));
  const major = Math.trunc(rounded);

  // Extract the minor part reliably from the string representation.
  const parts = rounded.toFixed(2).split('.');
  const minor = parseInt(parts[1], 10);

  return [major, minor];
}

// ────────────────────────────────────────────────────────────────────
// Public API
// ────────────────────────────────────────────────────────────────────

/**
 * Convert a numeric currency amount into English words.
 *
 * @param amount   - The numeric value to convert (may be negative).
 * @param currency - A registered currency code (e.g. `"GHS"`, `"USD"`).
 * @returns A human-readable string such as
 *          `"Twenty-Five Ghana Cedis and Thirty Pesewas"`.
 *
 * @throws {TypeError} If `amount` is not a finite number.
 * @throws {TypeError} If `currency` is not a non-empty string.
 * @throws {Error}     If `currency` is not a registered currency code.
 *
 * @example
 * ```ts
 * amountToWords(25.30, 'GHS');
 * // "Twenty-Five Ghana Cedis and Thirty Pesewas"
 *
 * amountToWords(-5, 'USD');
 * // "Minus Five Dollars"
 *
 * amountToWords(0, 'BDT');
 * // "Zero Taka"
 * ```
 */
export function amountToWords(amount: number, currency: CurrencyCode): string {
  // ── Validate inputs ──────────────────────────────────────────────
  validateAmount(amount);
  validateCurrency(currency);

  const config = getCurrencyConfig(currency);

  // ── Handle negative values ───────────────────────────────────────
  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);

  // ── Decompose into major + minor integers ────────────────────────
  const [major, minor] = decompose(absAmount);

  // ── Format words ─────────────────────────────────────────────────
  const words = formatCurrencyWords(major, minor, config);

  return isNegative ? `Minus ${words}` : words;
}

// Re-export everything consumers may need.
export { registerCurrency, getRegisteredCurrencies };
export type { CurrencyCode, CurrencyConfig, DefaultCurrencyCode } from './types';
