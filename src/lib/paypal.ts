export const TELEGRAM_URL = 'https://t.me/paypaldonecogel';
export const WHATSAPP_NUMBER = '6288274325328';
export const TOPUP_SERVICE = 'Top Up Saldo PayPal';
// Rupiah charged for every 1 USD of PayPal balance topped up.
export const TOPUP_RATE = 18500;
export function topupTotal(amountUsd: number) {
  return Math.max(0, amountUsd) * TOPUP_RATE;
}
export const rupiah = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
