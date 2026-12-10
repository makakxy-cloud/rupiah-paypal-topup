import { describe, it, expect } from 'vitest';
import { TOPUP_RATE, topupTotal, TESTIMONI_URL, whatsappUrl, convertRate, convertTotal, serviceLabel } from './paypal';

describe('Convert payout', () => {
  it('pays Rp 14.000 per USD below $100', () => { expect(convertRate(99)).toBe(14000); expect(convertTotal(50)).toBe(700000); });
  it('has no fixed rate from $100: the admin confirms it', () => { expect(convertRate(100)).toBeNull(); expect(convertTotal(100)).toBeNull(); });
});

describe('Order service label', () => {
  it('shows a clean label for orders stored under an old service name', () => {
    expect(serviceLabel('Convert PayPal ke Rupiah')).toBe('Convert Saldo USD ke Rupiah');
    expect(serviceLabel('convert')).toBe('Convert Saldo USD ke Rupiah');
    expect(serviceLabel('Top Up Saldo PayPal')).toBe('Top Up Saldo USD');
    expect(serviceLabel(null)).toBe('Top Up Saldo USD');
  });
});

describe('Top up price', () => {
  it('charges Rp 18.500 per USD', () => expect(TOPUP_RATE).toBe(18500));
  it('uses the same rate for small and large amounts', () => { expect(topupTotal(1)).toBe(18500); expect(topupTotal(100)).toBe(1850000); });
  it('does not produce a negative order value', () => expect(topupTotal(-1)).toBe(0));
  it('sends testimonial buttons to the admin WhatsApp, not to a link carrying a brand name', () => { expect(TESTIMONI_URL.startsWith('https://wa.me/6288274325328?text=')).toBe(true); expect(TESTIMONI_URL.toLowerCase()).not.toContain('paypal'); });
  it('preserves the original WhatsApp contact', () => expect(whatsappUrl('Halo')).toBe('https://wa.me/6288274325328?text=Halo'));
});
