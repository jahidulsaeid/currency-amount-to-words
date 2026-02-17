import { describe, it, expect } from 'vitest';
import { amountToWords, registerCurrency, getRegisteredCurrencies } from '../index';

// ────────────────────────────────────────────────────────────────────
// GHS – Ghana Cedi / Pesewa
// ────────────────────────────────────────────────────────────────────
describe('amountToWords – GHS', () => {
  it('converts an integer amount', () => {
    expect(amountToWords(25, 'GHS')).toBe('Twenty-Five Ghana Cedis');
  });

  it('converts a decimal amount', () => {
    expect(amountToWords(25.3, 'GHS')).toBe(
      'Twenty-Five Ghana Cedis and Thirty Pesewas',
    );
  });

  it('handles singular major unit (1)', () => {
    expect(amountToWords(1, 'GHS')).toBe('One Ghana Cedi');
  });

  it('handles singular minor unit (x.01)', () => {
    expect(amountToWords(5.01, 'GHS')).toBe(
      'Five Ghana Cedis and One Pesewa',
    );
  });

  it('handles zero → "Zero <major plural>"', () => {
    expect(amountToWords(0, 'GHS')).toBe('Zero Ghana Cedis');
  });

  it('handles minor-only (0.50)', () => {
    expect(amountToWords(0.5, 'GHS')).toBe('Fifty Pesewas');
  });

  it('handles minor-only singular (0.01)', () => {
    expect(amountToWords(0.01, 'GHS')).toBe('One Pesewa');
  });

  it('handles 1.01 (both singular)', () => {
    expect(amountToWords(1.01, 'GHS')).toBe(
      'One Ghana Cedi and One Pesewa',
    );
  });
});

// ────────────────────────────────────────────────────────────────────
// BDT – Taka / Paisa
// ────────────────────────────────────────────────────────────────────
describe('amountToWords – BDT', () => {
  it('converts an integer', () => {
    expect(amountToWords(100, 'BDT')).toBe('One Hundred Taka');
  });

  it('handles 1 Taka (singular = plural for Taka)', () => {
    expect(amountToWords(1, 'BDT')).toBe('One Taka');
  });

  it('converts a decimal', () => {
    expect(amountToWords(99.99, 'BDT')).toBe(
      'Ninety-Nine Taka and Ninety-Nine Paisa',
    );
  });

  it('zero', () => {
    expect(amountToWords(0, 'BDT')).toBe('Zero Taka');
  });

  it('minor-only', () => {
    expect(amountToWords(0.75, 'BDT')).toBe('Seventy-Five Paisa');
  });
});

// ────────────────────────────────────────────────────────────────────
// USD – Dollar / Cent
// ────────────────────────────────────────────────────────────────────
describe('amountToWords – USD', () => {
  it('converts an integer', () => {
    expect(amountToWords(10, 'USD')).toBe('Ten Dollars');
  });

  it('singular dollar', () => {
    expect(amountToWords(1, 'USD')).toBe('One Dollar');
  });

  it('converts a decimal', () => {
    expect(amountToWords(42.5, 'USD')).toBe('Forty-Two Dollars and Fifty Cents');
  });

  it('singular cent', () => {
    expect(amountToWords(3.01, 'USD')).toBe('Three Dollars and One Cent');
  });

  it('zero', () => {
    expect(amountToWords(0, 'USD')).toBe('Zero Dollars');
  });

  it('minor-only', () => {
    expect(amountToWords(0.99, 'USD')).toBe('Ninety-Nine Cents');
  });
});

// ────────────────────────────────────────────────────────────────────
// Negative values
// ────────────────────────────────────────────────────────────────────
describe('amountToWords – negative values', () => {
  it('prefixes with "Minus"', () => {
    expect(amountToWords(-5, 'USD')).toBe('Minus Five Dollars');
  });

  it('handles negative decimal', () => {
    expect(amountToWords(-25.3, 'GHS')).toBe(
      'Minus Twenty-Five Ghana Cedis and Thirty Pesewas',
    );
  });

  it('handles -0 as zero', () => {
    // -0 is === 0 in JS; Math.abs(-0) === 0
    expect(amountToWords(-0, 'USD')).toBe('Zero Dollars');
  });
});

// ────────────────────────────────────────────────────────────────────
// Large numbers
// ────────────────────────────────────────────────────────────────────
describe('amountToWords – large numbers', () => {
  it('handles thousands', () => {
    expect(amountToWords(1000, 'USD')).toBe('One Thousand Dollars');
  });

  it('handles millions', () => {
    expect(amountToWords(1_000_000, 'USD')).toBe('One Million Dollars');
  });

  it('handles billions', () => {
    expect(amountToWords(1_000_000_000, 'USD')).toBe('One Billion Dollars');
  });

  it('handles trillions', () => {
    expect(amountToWords(1_000_000_000_000, 'USD')).toBe('One Trillion Dollars');
  });

  it('handles a complex large decimal', () => {
    expect(amountToWords(1_234_567.89, 'GHS')).toBe(
      'One Million, Two Hundred Thirty-Four Thousand, Five Hundred Sixty-Seven Ghana Cedis and Eighty-Nine Pesewas',
    );
  });
});

// ────────────────────────────────────────────────────────────────────
// Rounding
// ────────────────────────────────────────────────────────────────────
describe('amountToWords – rounding', () => {
  it('rounds 0.999 → 1.00', () => {
    expect(amountToWords(0.999, 'USD')).toBe('One Dollar');
  });

  it('rounds 1.005 → 1.01 (banker-style toFixed)', () => {
    expect(amountToWords(1.005, 'USD')).toBe('One Dollar');
  });

  it('rounds 1.999 → 2.00', () => {
    expect(amountToWords(1.999, 'USD')).toBe('Two Dollars');
  });

  it('rounds 0.001 → 0.00', () => {
    expect(amountToWords(0.001, 'USD')).toBe('Zero Dollars');
  });

  it('rounds 99.995 correctly', () => {
    expect(amountToWords(99.995, 'USD')).toBe('One Hundred Dollars');
  });
});

// ────────────────────────────────────────────────────────────────────
// Invalid inputs
// ────────────────────────────────────────────────────────────────────
describe('amountToWords – invalid inputs', () => {
  it('throws on NaN', () => {
    expect(() => amountToWords(NaN, 'USD')).toThrow(TypeError);
  });

  it('throws on Infinity', () => {
    expect(() => amountToWords(Infinity, 'USD')).toThrow(TypeError);
  });

  it('throws on -Infinity', () => {
    expect(() => amountToWords(-Infinity, 'USD')).toThrow(TypeError);
  });

  it('throws on string amount', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => amountToWords('25' as any, 'USD')).toThrow(TypeError);
  });

  it('throws on null amount', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => amountToWords(null as any, 'USD')).toThrow(TypeError);
  });

  it('throws on undefined amount', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => amountToWords(undefined as any, 'USD')).toThrow(TypeError);
  });

  it('throws on empty currency string', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => amountToWords(10, '' as any)).toThrow(TypeError);
  });

  it('throws on numeric currency', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => amountToWords(10, 123 as any)).toThrow(TypeError);
  });

  it('throws on unsupported currency code', () => {
    expect(() => amountToWords(10, 'XYZ')).toThrow(/Unsupported currency code/);
  });
});

// ────────────────────────────────────────────────────────────────────
// registerCurrency
// ────────────────────────────────────────────────────────────────────
describe('registerCurrency', () => {
  it('registers and uses a new currency', () => {
    registerCurrency({
      code: 'EUR',
      major: 'Euro',
      majorPlural: 'Euros',
      minor: 'Cent',
      minorPlural: 'Cents',
    });

    expect(amountToWords(15.5, 'EUR')).toBe('Fifteen Euros and Fifty Cents');
  });

  it('allows overriding an existing currency', () => {
    registerCurrency({
      code: 'USD',
      major: 'US Dollar',
      majorPlural: 'US Dollars',
      minor: 'Cent',
      minorPlural: 'Cents',
    });

    expect(amountToWords(1, 'USD')).toBe('One US Dollar');

    // Restore default for other tests
    registerCurrency({
      code: 'USD',
      major: 'Dollar',
      majorPlural: 'Dollars',
      minor: 'Cent',
      minorPlural: 'Cents',
    });
  });

  it('throws when config is invalid', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => registerCurrency(null as any)).toThrow();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => registerCurrency({ code: '' } as any)).toThrow();
  });
});

// ────────────────────────────────────────────────────────────────────
// getRegisteredCurrencies
// ────────────────────────────────────────────────────────────────────
describe('getRegisteredCurrencies', () => {
  it('returns an array containing the default codes', () => {
    const codes = getRegisteredCurrencies();
    expect(codes).toContain('GHS');
    expect(codes).toContain('BDT');
    expect(codes).toContain('USD');
  });

  it('includes a dynamically registered currency', () => {
    registerCurrency({
      code: 'NGN',
      major: 'Naira',
      majorPlural: 'Naira',
      minor: 'Kobo',
      minorPlural: 'Kobo',
    });
    expect(getRegisteredCurrencies()).toContain('NGN');
  });
});
