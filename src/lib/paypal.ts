export const WHATSAPP_NUMBER = '6288274325328';
// Where the testimonial buttons lead: the admin's WhatsApp, asking for transaction proof.
export const TESTIMONI_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo Admin Done Cogel, saya ingin melihat testimoni dan bukti transaksi.')}`;
export const TOPUP_SERVICE = 'Top Up Saldo USD';
// Rupiah charged for every 1 USD of USD balance topped up.
export const TOPUP_RATE = 18500;
export function topupTotal(amountUsd: number) {
  return Math.max(0, amountUsd) * TOPUP_RATE;
}
export const CONVERT_SERVICE = 'Convert Saldo USD ke Rupiah';
// Rupiah paid out for every 1 USD of USD balance converted. From the threshold up there is no
// fixed rate: the admin confirms it, so the rate is null.
export const CONVERT_THRESHOLD_USD = 100;
export const CONVERT_RATE_SMALL = 14000;
export const CONVERT_RATE_LARGE: number | null = null;
export function convertRate(amountUsd: number): number | null {
  return amountUsd >= CONVERT_THRESHOLD_USD ? CONVERT_RATE_LARGE : CONVERT_RATE_SMALL;
}
export function convertTotal(amountUsd: number): number | null {
  const rate = convertRate(amountUsd);
  return rate === null ? null : Math.max(0, amountUsd) * rate;
}
// Orders store their own service text. Any text naming a convert is a convert; everything else is a top up.
export const isConvertService = (service: string | null | undefined) => (service ?? '').toLowerCase().includes('convert');
export const serviceLabel = (service: string | null | undefined) => (isConvertService(service) ? CONVERT_SERVICE : TOPUP_SERVICE);
export const rupiah = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
