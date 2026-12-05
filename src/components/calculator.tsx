import { usePreferences } from '@/components/preferences';
import { useState } from 'react';
import { Wallet, ArrowRight, MessageCircle, ShieldCheck, Info, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TOPUP_RATE, TOPUP_SERVICE, topupTotal, rupiah, whatsappUrl } from '@/lib/paypal';
import { insertTransaction, type DbTransaction } from '@/lib/supabase';

export function Calculator() {
  const { tr } = usePreferences();
  const [amount, setAmount] = useState('100');
  const [target, setTarget] = useState('');
  const [method, setMethod] = useState('DANA');
  const [invoice, setInvoice] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const usd = Number(amount) || 0;
  const rate = TOPUP_RATE;
  const total = topupTotal(usd);

  // SIMPAN OTOMATIS KE CLOUD DATABASE SUPABASE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newId = `TC-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(newId);

    const newTransaction: DbTransaction = {
      id: newId,
      customer_name: target || 'Pelanggan',
      whatsapp: target,
      service: TOPUP_SERVICE,
      amount_usd: usd,
      total_idr: rupiah(total),
      target_account: target,
      status: 'Menunggu Saldo',
    };

    // Kirim langsung ke server internet Supabase
    await insertTransaction(newTransaction);

    setIsSubmitting(false);
    setInvoice(true);
  };

  const orderMessage = `Halo Admin TransferCepat, saya ingin konfirmasi pesanan.\nID Transaksi: ${orderId}\nLayanan: ${TOPUP_SERVICE}\nNominal top up: $${usd} USD\nRate: ${rupiah(rate)} per USD\nTotal bayar: ${rupiah(total)}\nBayar melalui: ${method}\nEmail PayPal tujuan: ${target}\nMohon diproses, terima kasih.`;

  return (
    <section className="calculator-band" id="kalkulator">
      <div className="site-width calculator-layout">
        <div className="calculator-intro">
          <span className="eyebrow">{tr("KALKULATOR TOP UP PAYPAL")}</span>
          <h2>{tr("Hitung dulu.")}<br/><span className="text-primary">{tr("Top up kemudian.")}</span></h2>
          <p>{tr("Ketahui total Rupiah yang perlu Anda bayar.")}<br/>{tr("Transparan sejak awal, tanpa tebak-tebakan.")}</p>
          <div className="calc-feature"><ShieldCheck size={19}/><span>{tr("Satu rate untuk semua nominal")}</span></div>
          <div className="calc-feature"><Wallet size={19}/><span>{tr("Bayar lewat bank lokal & e-wallet Indonesia")}</span></div>
          <div className="rate-notice"><Info size={15}/><span>{tr("Rate dapat berubah. Konfirmasi rate terbaru kepada admin sebelum melakukan pembayaran.")}</span></div>
        </div>

        <form className="calculator" onSubmit={handleSubmit}>
          <div className="calc-title">
            <h3>{tr("Kalkulator Top Up")}</h3>
            <span>IDR <ArrowRight size={12}/> USD</span>
          </div>

          <div className="rates">
            <span>{tr("Rate top up saldo PayPal")} <strong>{rupiah(TOPUP_RATE)}</strong></span>
            <span>{tr("Berlaku untuk")} <strong>1 USD</strong></span>
          </div>

          <label htmlFor="usd">{tr("Nominal top up")}</label>
          <div className="amount-input">
            <span>$</span>
            <input id="usd" type="number" min="0.01" step="0.01" required value={amount} onChange={e=>setAmount(e.target.value)} aria-label={tr("Nominal top up USD")}/>
            <span>USD</span>
          </div>

          <div className="calc-row">
            <div>
              <label htmlFor="method">{tr("Bayar melalui")}</label>
              <select id="method" value={method} onChange={e => setMethod(e.target.value)}>
                {['DANA','OVO','GoPay','ShopeePay','BCA','Mandiri','BNI','BRI','Bank lainnya'].map(m=><option key={m} value={m}>{tr(m)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="target">{tr("Email PayPal tujuan")}</label>
              <input id="target" type="email" required value={target} onChange={e=>setTarget(e.target.value)} placeholder="nama@email.com"/>
            </div>
          </div>

          <div className="calc-result">
            <span>{tr("Total yang Anda bayar")}<small>1 USD = {rupiah(rate)}</small></span>
            <output aria-live="polite">{rupiah(total)}</output>
          </div>

          <Button className="order-button" type="submit" disabled={isSubmitting}>
            <MessageCircle/>{isSubmitting ? 'Menyimpan ke Cloud...' : tr("Lanjutkan ke WhatsApp")} <ArrowRight/>
          </Button>
          <p className="calc-footnote"><ShieldCheck size={12}/>{tr("Pesanan dikonfirmasi langsung oleh admin")}</p>
        </form>
      </div>

      {invoice && (
        <div className="modal-backdrop" onClick={()=>setInvoice(false)}>
          <div className="order-modal" role="dialog" aria-modal="true" aria-labelledby="order-title" onClick={e=>e.stopPropagation()}>
            <Button variant="ghost" size="icon" className="modal-close" aria-label={tr("Tutup ringkasan")} onClick={()=>setInvoice(false)}><X/></Button>
            <span className="summary-icon"><Check/></span>
            <span className="eyebrow">{tr("RINGKASAN PESANAN")}</span>
            <h2 id="order-title">{tr("Siap dikonfirmasi.")}</h2>
            <p>{tr("Pesanan Anda telah otomatis tersimpan di database online. Simpan ID transaksi ini untuk melacak status pesanan:")}</p>
            <dl>
              <div style={{ backgroundColor: 'var(--accent)', padding: '10px', borderRadius: '6px' }}>
                <dt style={{ fontWeight: 800, color: 'var(--primary)' }}>{tr("ID Transaksi Online")}</dt>
                <dd style={{ fontSize: '16px', color: 'var(--primary)', fontWeight: 800 }}>{orderId}</dd>
              </div>
              <div><dt>{tr("Layanan")}</dt><dd>{tr(TOPUP_SERVICE)}</dd></div>
              <div><dt>{tr("Nominal top up")}</dt><dd>${usd} USD</dd></div>
              <div><dt>{tr("Bayar melalui")}</dt><dd>{method}</dd></div>
              <div><dt>{tr("Email PayPal tujuan")}</dt><dd>{target}</dd></div>
              <div><dt>{tr("Total bayar")}</dt><dd>{rupiah(total)}</dd></div>
            </dl>
            <Button asChild className="order-button">
              <a href={whatsappUrl(orderMessage)} target="_blank" rel="noopener noreferrer">
                <MessageCircle/>{tr("Kirim pesanan ke WhatsApp")} <ArrowRight/>
              </a>
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
