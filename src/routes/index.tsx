import { usePreferences } from '@/components/preferences';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Search, Send, ShieldCheck, ShoppingBag, Zap } from 'lucide-react';
import { ArticleCard } from '@/components/content-page';
import { blogArticles } from '@/lib/articles';
import { SITE_URL } from '@/lib/metadata';
import { Button } from '@/components/ui/button';
import { BenefitsSection, TelegramSection } from '@/components/site';
import { ConvertCalculator } from '@/components/convert-calculator';
import { ConvertFlow } from '@/components/convert-flow';
import { TESTIMONI_URL, rupiah } from '@/lib/paypal';
import { useRates } from '@/lib/rates';
import content from '@/data/source-content.json';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Jasa Bayar & Jasa Convert PayPal Terpercaya — JasaTopPay' },
      {
        name: 'description',
        content:
          'Jasa Bayar belanja website luar negeri dan Jasa Convert saldo PayPal ke Rupiah terpercaya. Cairkan atau bayar lewat BCA, Mandiri, BNI, BRI, DANA, OVO, GoPay dalam 5–15 menit.',
      },
      {
        name: 'keywords',
        content:
          'jasa bayar, jasa bayar paypal, jasa bayar belanja luar negeri, jasa convert paypal, convert paypal ke rupiah, cairkan saldo paypal, jasatoppay, done cogel',
      },
      { property: 'og:title', content: 'Jasa Bayar & Jasa Convert PayPal Terpercaya — JasaTopPay' },
      {
        property: 'og:description',
        content:
          'Jasa Bayar belanja website luar negeri dan Jasa Convert saldo PayPal ke Rupiah lewat bank lokal & e-wallet Indonesia.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_URL}/` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'JasaTopPay',
          alternateName: ['Done Cogel', 'TransferCepat'],
          url: `${SITE_URL}/`,
          inLanguage: 'id',
        }),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: content.faqItems.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Home,
});

const ABOUT_SERVICE = [
  { q: 'Apa itu Jasa Bayar & Convert PayPal ini?', a: 'JasaTopPay (Done Cogel) membantu Anda bertransaksi lewat PayPal di Indonesia: Jasa Bayar untuk checkout belanja di website luar negeri, dan Jasa Convert untuk mencairkan saldo PayPal ke rekening bank atau e-wallet lokal.' },
  { q: 'Untuk siapa layanan ini?', a: 'Untuk pembeli yang ingin berbelanja atau berlangganan aplikasi di website luar negeri tanpa kartu kredit, serta freelancer dan penjual yang menerima bayaran PayPal dari klien luar negeri.' },
  { q: 'Apa saja yang bisa dibantu?', a: 'Jasa Bayar Belanja berarti admin membayarkan pesanan Anda di marketplace, aplikasi, kursus, atau invoice luar negeri. Jasa Convert mengubah saldo PayPal menjadi Rupiah di BCA, Mandiri, BNI, BRI, DANA, OVO, GoPay, atau ShopeePay.' },
  { q: 'Bagaimana transaksinya berjalan?', a: 'Untuk Convert, Anda hitung di kalkulator, buat pesanan, dan konfirmasi via WhatsApp (wajib kirim via Teman & Keluarga). Untuk Jasa Bayar, cukup kirim tautan produk/tagihan ke admin via WhatsApp.' },
  { q: 'Apa yang tidak pernah kami minta?', a: 'Kami tidak pernah meminta kata sandi, kode OTP, atau akses masuk ke akun PayPal maupun akun toko Anda.' },
  { q: 'Apakah ini layanan resmi PayPal?', a: 'Bukan. Ini layanan independen yang tidak terafiliasi, tidak disponsori, dan tidak didukung oleh PayPal. PayPal adalah merek dagang milik PayPal, Inc.' },
];

function Home() {
  const { tr } = usePreferences();
  const rates = useRates();

  return (
    <>
      <section className="hero">
        <div className="hero-motion" aria-hidden="true">
          <span className="hero-beam" />
          {['$', 'Rp', '$', 'Rp', '$', 'Rp', '$'].map((c, i) => <span key={i} className={`hero-coin hero-coin-${i}`}>{c}</span>)}
        </div>
        <div className="site-width hero-grid">
          <div className="hero-copy">
            <span className="hero-badge"><ShieldCheck size={14} />{tr('JASA BAYAR & JASA CONVERT PAYPAL TERPERCAYA')}</span>
            <h1>{tr('Jasa Bayar & Convert PayPal.')} <em>{tr('Cepat. Mudah.')} {tr('Terpercaya.')}</em></h1>
            <p>{tr('Layanan Jasa Bayar belanja website luar negeri dan Jasa Convert saldo PayPal ke Rupiah. Proses 5–15 menit lewat bank lokal & e-wallet Indonesia.')}</p>
            <dl className="hero-stats">
              <div><dt>{tr('Rate convert < $100')}</dt><dd>{rupiah(rates.convert_rate_small)}<small>/ USD</small></dd></div>
              <div><dt>{tr('Proses')}</dt><dd>5–15<small>{tr('menit')}</small></dd></div>
              <div><dt>{tr('Bank & e-wallet')}</dt><dd>8<small>{tr('tujuan cair')}</small></dd></div>
            </dl>
            <div className="hero-actions">
              <Button asChild size="lg" variant="outline">
                <Link to="/jasa-bayar"><ShoppingBag />{tr('Jasa Bayar Belanja')} <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={TESTIMONI_URL} target="_blank" rel="noopener noreferrer"><Send />{tr('Lihat Testimoni')} <ArrowUpRight /></a>
              </Button>
              <Button asChild size="lg" variant="ghost"><Link to="/lacak"><Search />{tr('Lacak Pesanan')}</Link></Button>
            </div>
          </div>
          <ConvertCalculator />
        </div>
        <div className="site-width payment-strip">
          <span>{tr('Pembayaran Jasa Bayar & pencairan Convert lewat bank')} {tr('dan e-wallet favorit Anda')}</span>
          <ul className="payment-logos">
            {['BCA', 'Mandiri', 'BNI', 'BRI', 'DANA', 'OVO', 'GoPay', 'ShopeePay'].map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      </section>

      <BenefitsSection />

      <section className="section site-width" aria-labelledby="services-title">
        <div className="section-heading">
          <span className="eyebrow">{tr('LAYANAN KAMI')}</span>
          <h2 id="services-title">{tr('Dua layanan utama untuk kebutuhan PayPal Anda.')}</h2>
        </div>
        <div className="service-duo">
          <Link to="/jasa-bayar">
            <h3>{tr('Jasa Bayar Belanja Luar Negeri')}</h3>
            <p>{tr('Admin membayarkan belanja Anda di website luar negeri (eBay, Amazon, langganan aplikasi, kursus, invoice). Cukup kirim tautannya.')}</p>
            <span>{tr('Lihat Jasa Bayar')} <ArrowRight size={16} /></span>
          </Link>
          <Link to="/convert">
            <h3>{tr('Jasa Convert PayPal ke Rupiah')}</h3>
            <p>{tr('Cairkan saldo PayPal Anda ke rekening bank lokal atau e-wallet Indonesia dalam 5–15 menit.')}</p>
            <span>{tr('Convert PayPal Sekarang')} <ArrowRight size={16} /></span>
          </Link>
        </div>
      </section>

      <section className="section site-width" aria-labelledby="about-service-title">
        <div className="section-heading">
          <span className="eyebrow">{tr('TENTANG LAYANAN')}</span>
          <h2 id="about-service-title">{tr('Penjelasan tentang jasa PayPal ini.')}</h2>
          <p>{tr('Hal yang perlu Anda ketahui sebelum memakai layanan kami.')}</p>
        </div>
        <div className="explain-grid">
          {ABOUT_SERVICE.map((item, i) => (
            <article key={item.q}>
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{tr(item.q)}</h3>
              <p>{tr(item.a)}</p>
            </article>
          ))}
        </div>
      </section>

      <ConvertFlow />

      <TelegramSection />

      <section className="section site-width">
        <div className="section-heading section-heading-row">
          <div>
            <span className="eyebrow">{tr('BLOG & PANDUAN')}</span>
            <h2>{tr('Pelajari sebelum bertransaksi.')}</h2>
          </div>
          <Button asChild variant="outline"><Link to="/blog">{tr('Semua artikel')} <ArrowRight /></Link></Button>
        </div>
        <div className="article-grid">
          {blogArticles.slice(0, 6).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      <section className="section site-width faq-preview">
        <div className="section-heading">
          <span className="eyebrow">{tr('PERTANYAAN UMUM')}</span>
          <h2>{tr('Masih ada yang ingin ditanyakan?')}</h2>
        </div>
        <div className="faq-list">
          {content.faqItems.slice(0, 4).map((f) => (
            <details key={f.q}>
              <summary>{tr(f.q)}</summary>
              <p>{tr(f.a)}</p>
            </details>
          ))}
        </div>
        <Button asChild variant="link"><Link to="/faq">{tr('Lihat semua FAQ')} <ArrowRight /></Link></Button>
      </section>

      <section className="site-width">
        <div className="cta-band">
          <div>
            <Zap size={22} />
            <h2>{tr('Butuh Jasa Bayar atau Convert PayPal?')}</h2>
            <p>{tr('Pilih layanan yang Anda butuhkan, buat pesanan, dan pantau prosesnya hingga selesai.')}</p>
          </div>
          <Button asChild size="lg"><Link to="/jasa-bayar">{tr('Pakai Jasa Bayar')} <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}
