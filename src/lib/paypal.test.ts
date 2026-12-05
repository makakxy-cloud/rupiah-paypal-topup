import { describe, it, expect } from 'vitest';
import { TOPUP_RATE, topupTotal, TELEGRAM_URL, whatsappUrl } from './paypal';

describe('Top up price', () => {
  it('charges Rp 18.500 per USD', () => expect(TOPUP_RATE).toBe(18500));
  it('uses the same rate for small and large amounts', () => { expect(topupTotal(1)).toBe(18500); expect(topupTotal(100)).toBe(1850000); });
  it('does not produce a negative order value', () => expect(topupTotal(-1)).toBe(0));
  it('uses the requested Telegram testimonial destination', () => expect(TELEGRAM_URL).toBe('https://t.me/paypaldonecogel'));
  it('preserves the original WhatsApp contact', () => expect(whatsappUrl('Halo')).toBe('https://wa.me/6288274325328?text=Halo'));
});
