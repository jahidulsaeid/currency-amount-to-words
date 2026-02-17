import type { CurrencyConfig } from './types';

/**
 * Internal registry that maps currency codes to their configuration.
 *
 * Pre-loaded with three default currencies: GHS, BDT, and USD.
 * Additional currencies can be added at runtime via `registerCurrency()`.
 */
const currencyRegistry = new Map<string, CurrencyConfig>([
  [
    'GHS',
    {
      code: 'GHS',
      major: 'Ghana Cedi',
      majorPlural: 'Ghana Cedis',
      minor: 'Pesewa',
      minorPlural: 'Pesewas',
    },
  ],
  [
    'BDT',
    {
      code: 'BDT',
      major: 'Taka',
      majorPlural: 'Taka',
      minor: 'Paisa',
      minorPlural: 'Paisa',
    },
  ],
  [
    'USD',
    {
      code: 'USD',
      major: 'Dollar',
      majorPlural: 'Dollars',
      minor: 'Cent',
      minorPlural: 'Cents',
    },
  ],
]);

/**
 * Retrieve the configuration for a given currency code.
 *
 * @param code - A registered currency code (e.g. "GHS").
 * @returns The matching `CurrencyConfig`.
 * @throws {Error} If the currency code is not found in the registry.
 */
export function getCurrencyConfig(code: string): CurrencyConfig {
  const config = currencyRegistry.get(code);
  if (!config) {
    throw new Error(
      `Unsupported currency code: "${code}". ` +
        `Use registerCurrency() to add it first.`,
    );
  }
  return config;
}

/**
 * Register a new currency (or overwrite an existing one).
 *
 * @param config - Full currency configuration object.
 *
 * @example
 * ```ts
 * registerCurrency({
 *   code: 'EUR',
 *   major: 'Euro',
 *   majorPlural: 'Euros',
 *   minor: 'Cent',
 *   minorPlural: 'Cents',
 * });
 * ```
 */
export function registerCurrency(config: CurrencyConfig): void {
  if (!config || typeof config.code !== 'string' || config.code.length === 0) {
    throw new Error('A valid currency config with a non-empty "code" is required.');
  }

  currencyRegistry.set(config.code, { ...config });
}

/**
 * Return the list of all currently registered currency codes.
 * Useful for debugging / introspection.
 */
export function getRegisteredCurrencies(): string[] {
  return [...currencyRegistry.keys()];
}
