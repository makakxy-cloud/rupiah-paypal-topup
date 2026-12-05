import { usePreferences } from '@/components/preferences';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, ShieldCheck, Zap, Send, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BenefitsSection, TelegramSection } from '@/components/site';
import { Calculator } from '@/components/calculator';
import { TELEGRAM_URL } from '@/lib/paypal';
import hero from '@/assets/payments-hero.jpg';
import content from '@/data/source-content.json';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Jasa Top Up Saldo PayPal Rate Rp 18.500 — TransferCepat' },
      {
        name: 'description',
        content:
          'Jasa top up saldo PayPal dengan rate Rp 18.500 per USD. Bayar lewat BCA, Mandiri, BRI, DANA, OVO, atau GoPay, saldo masuk ke PayPal Anda dalam 5–15 menit.',
      },
      {
        name: 'keywords',
        content:
          'top up paypal, jasa top up paypal, top up saldo paypal, isi saldo paypal, beli saldo paypal, jasa isi saldo paypal, top up paypal via dana, top up paypal via bca, top up paypal murah, rate top up paypal, cara top up paypal, transfercepat, done cogel',
      },
      { property: 'og:title', content: 'TransferCepat — Jasa Top Up Saldo PayPal Rate Rp 18.500' },
      {
        property: 'og:description',
        content:
          'Top up saldo PayPal dengan rate Rp 18.500 per USD. Bayar pakai bank lokal atau e-wallet, proses cepat dan aman.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://transfercepat.com' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Home,
});

function Home() {
  const { tr } = usePreferences();

  return (
    <>
      {/* HERO SECTION */}
      <section className="home-hero">
        <img
          className="hero-image"
          src={hero}
          alt="Jasa top up saldo PayPal dengan pembayaran bank lokal dan e-wallet"
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="site-width hero-inner">
          <div className="hero-copy">
            <span className="hero-badge">
              <ShieldCheck size={13} />
              {tr("JASA TOP UP SALDO PAYPAL TERPERCAYA")}
            </span>
            <h1>
              {tr("Top up saldo PayPal.")}<br />
              <span className="text-primary">
                {tr("Cepat. Mudah.")}<br />
                {tr("Terpercaya.")}
              </span>
            </h1>
            <p>
              {tr("Isi saldo PayPal Anda dengan rate Rp 18.500 per USD. Bayar pakai transfer bank atau e-wallet lokal, saldo dikirim langsung ke email PayPal Anda. Melayani sejak 2018.")}
            </p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <a href="#kalkulator">{tr("Top Up PayPal Sekarang")} <ArrowRight /></a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <Send />{tr("Lihat Testimoni")} <ArrowUpRight />
                </a>
              </Button>
            </div>
            <div className="hero-trust">
              <ShieldCheck size={14} />
              <span>{tr("Sejak 2018")}</span>
              <span>·</span>
              <Zap size={13} />
              <span>{tr("Proses 5–15 menit setelah bayar")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* STRIP METODE PEMBAYARAN */}
      <div className="payment-strip">
        <div className="site-width payment-inner">
          <span>{tr("Bayar top up lewat bank")}<br />{tr("dan e-wallet favorit Anda")}</span>
          <div className="payment-logos">
            <span className="payment-blue">BCA</span>
            <span>mandiri</span>
            <span>BNI</span>
            <span>BRI</span>
            <span className="payment-blue">DANA</span>
            <span>OVO</span>
            <span className="payment-green">gopay</span>
            <span className="payment-small">{tr("& lainnya")}</span>
          </div>
        </div>
      </div>

      {/* KEUNGGULAN TOP UP */}
      <BenefitsSection />

      {/* KALKULATOR TOP UP */}
      <Calculator />

      {/* ALUR TOP UP TIGA LANGKAH */}
      <section className="section site-width">
        <div className="section-centered centered-title">
          <span className="eyebrow">{tr("CARA TOP UP")}</span>
          <h2>{tr("Tiga langkah, beres.")}</h2>
        </div>
        <div className="steps-grid">
          {[
            { t: 'Masukkan nominal top up', d: 'Hitung total pembayaran di kalkulator dengan rate Rp 18.500 per USD.' },
            { t: 'Konfirmasi dengan admin', d: 'Kirim detail pesanan via WhatsApp. Admin mengonfirmasi pesanan dan tujuan pembayaran.' },
            { t: 'Saldo PayPal masuk', d: 'Setelah pembayaran tervalidasi, saldo dikirim ke email PayPal Anda.' },
          ].map((s, i) => (
            <div key={s.t}>
              <span className="step-number">0{i + 1}</span>
              <h3>{tr(s.t)}</h3>
              <p>{tr(s.d)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONI TELEGRAM */}
      <TelegramSection />

      {/* FAQ */}
      <section className="section site-width faq-preview">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{tr("PERTANYAAN UMUM")}</span>
            <h2>{tr("Masih ada yang ingin ditanyakan?")}</h2>
          </div>
        </div>
        {content.faqItems.slice(0, 4).map((f) => (
          <details key={f.q}>
            <summary>{tr(f.q)}</summary>
            <p>{tr(f.a)}</p>
          </details>
        ))}
        <div className="faq-more">
          <Button asChild variant="link">
            <Link to="/faq">{tr("Lihat semua FAQ")} <ArrowRight /></Link>
          </Button>
        </div>
      </section>

      {/* BANNER BAWAH LACAK PESANAN */}
      <div className="new-service-banner">
        <div className="site-width new-service-inner">
          <span>
            <Search size={21} />
            <span>{tr("Sudah memesan top up?")} <strong>{tr("Pantau statusnya di sini.")}</strong></span>
          </span>
          <Button asChild variant="link">
            <Link to="/lacak">{tr("Lacak Pesanan")} <ArrowUpRight /></Link>
          </Button>
        </div>
      </div>
    </>
  );
}
