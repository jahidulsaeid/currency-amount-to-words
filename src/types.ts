/**
 * Configuration for a single currency.
 *
 * @property code     - ISO 4217 currency code (e.g. "GHS", "USD").
 * @property major    - Name of the major unit in singular form (e.g. "Ghana Cedi").
 * @property majorPlural - Plural form of the major unit (e.g. "Ghana Cedis").
 * @property minor    - Name of the minor unit in singular form (e.g. "Pesewa").
 * @property minorPlural - Plural form of the minor unit (e.g. "Pesewas").
 */
export interface CurrencyConfig {
  code: string;
  major: string;
  majorPlural: string;
  minor: string;
  minorPlural: string;
}

/** Built-in currency codes. */
export type DefaultCurrencyCode = 'GHS' | 'BDT' | 'USD';

/**
 * Union of all recognised currency codes.
 *
 * Initially this equals `DefaultCurrencyCode`. After calling
 * `registerCurrency()` at runtime the registry accepts any string key,
 * so we widen the compile-time type to `string` as well to keep the DX
 * smooth for dynamic registrations.
 */
export type CurrencyCode = DefaultCurrencyCode | (string & {});
