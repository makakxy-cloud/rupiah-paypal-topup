import { PreferenceControls, usePreferences } from '@/components/preferences';
import { useAuth } from '@/components/auth-provider';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BadgeDollarSign, Clock, Mail, Menu, MessageCircle, Search, Send, UserRound, Wallet, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TESTIMONI_URL, rupiah, whatsappUrl } from '@/lib/paypal';
import { useRates } from '@/lib/rates';

export const benefits = [
  { title: 'Rate jelas & transparan', text: 'Rate convert di bawah $100 tampil langsung di kalkulator; nominal mulai $100 dan Jasa Bayar dikonfirmasi admin sebelum bertransaksi.', icon: BadgeDollarSign },
  { title: 'Proses 5–15 menit', text: 'Pembayaran Jasa Bayar maupun pencairan Convert diproses cepat setelah validasi oleh admin.', icon: Zap },
  { title: 'Bank lokal & e-wallet', text: 'BCA, Mandiri, BNI, BRI, DANA, OVO, GoPay, dan ShopeePay.', icon: Wallet },
  { title: 'Pesanan bisa dilacak', text: 'Setiap pesanan Convert mendapat ID transaksi untuk memantau status secara langsung.', icon: Search },
];

const NAV = [
  { to: '/jasa-bayar', label: 'Jasa Bayar' },
  { to: '/convert', label: 'Convert PayPal' },
  { to: '/lacak', label: 'Lacak Pesanan' },
  { to: '/ulasan', label: 'Ulasan' },
  { to: '/blog', label: 'Blog' },
  { to: '/panduan', label: 'Panduan' },
  { to: '/faq', label: 'FAQ' },
] as const;

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="brand" {...(onClick ? { onClick } : {})}>
      <span className="brand-mark" aria-hidden="true">$</span>
      <span>done<span className="brand-accent">cogel</span><small>JASA BAYAR & CONVERT PAYPAL</small></span>
    </Link>
  );
}

export function SiteHeader() {
  const { tr } = usePreferences();
  const { user, ready } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const accountLabel = ready && user ? 'Akun Saya' : 'Masuk';
  const accountTo = ready && user ? '/akun' : '/auth';

  return (
    <header className="site-header">
      <div className="site-width nav-inner">
        <Brand onClick={close} />
        <nav className="desktop-nav" aria-label={tr('Navigasi utama')}>
          {NAV.map((n) => <Link key={n.to} to={n.to} activeProps={{ className: 'nav-active' }}>{tr(n.label)}</Link>)}
        </nav>
        <div className="nav-tools">
          <PreferenceControls />
          <Button asChild variant="outline" className="header-account"><Link to={accountTo}><UserRound />{tr(accountLabel)}</Link></Button>
          <Button variant="ghost" size="icon" className="mobile-menu-toggle" aria-expanded={open} aria-label={open ? tr('Tutup menu') : tr('Buka menu')} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label={tr('Navigasi seluler')}>
          {NAV.map((n) => <Link key={n.to} to={n.to} onClick={close}>{tr(n.label)}</Link>)}
          <Link to="/berita" onClick={close}>{tr('Warta PayPal')}</Link>
          <Link to="/tentang" onClick={close}>{tr('Tentang Kami')}</Link>
          <Link to={accountTo} onClick={close}><UserRound size={15} /> {tr(accountLabel)}</Link>
          <a href={whatsappUrl('Halo Admin Done Cogel, saya ingin menggunakan Jasa Bayar / Convert PayPal.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} /> {tr('Hubungi Admin')}</a>
        </nav>
      )}
    </header>
  );
}

export function BenefitsSection() {
  const { tr } = usePreferences();
  const rates = useRates();
  const dynamicBenefits = [
    {
      title: `${tr('Rate Convert')} ${rupiah(rates.convert_rate_small)} / USD`,
      text: tr('Rate convert di bawah $100 tampil langsung di kalkulator; nominal mulai $100 dan Jasa Bayar dikonfirmasi admin sebelum bertransaksi.'),
      icon: BadgeDollarSign,
    },
    ...benefits.slice(1).map((s) => ({ ...s, title: tr(s.title), text: tr(s.text) })),
  ];

  return (
    <section className="section site-width" id="keunggulan">
      <div className="section-heading">
        <span className="eyebrow">{tr('KENAPA PAKAI JASA KAMI')}</span>
        <h2>{tr('Jasa Bayar & Convert PayPal,')} <em>{tr('tanpa ribet.')}</em></h2>
        <p>{tr('Alur jelas, konfirmasi langsung dengan admin, dan pencairan atau pembayaran dalam 5–15 menit.')}</p>
      </div>
      <div className="bento">
        {dynamicBenefits.map((s, i) => (
          <div key={i} className={`bento-item bento-${i}`}>
            <span className="bento-icon"><s.icon size={22} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TelegramSection() {
  const { tr } = usePreferences();
  return (
    <section className="site-width">
      <div className="telegram-band">
        <div>
          <span className="eyebrow">{tr('BUKTI TRANSAKSI, BUKAN SEKADAR JANJI')}</span>
          <h2>{tr('Kenali kami dari')} {tr('cerita pelanggan.')}</h2>
          <p>{tr('Lihat testimoni dan dokumentasi transaksi Done Cogel')} {tr('langsung lewat WhatsApp admin.')}</p>
        </div>
        <div className="telegram-actions">
          <Button asChild variant="telegram" size="lg">
            <a href={TESTIMONI_URL} target="_blank" rel="noopener noreferrer"><Send />{tr('Lihat Testimoni via WhatsApp')} <ArrowUpRight /></a>
          </Button>
          <Button asChild variant="outline" size="lg"><Link to="/ulasan">{tr('Baca ulasan pelanggan')} <ArrowRight /></Link></Button>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { tr } = usePreferences();
  return (
    <footer className="site-footer">
      <div className="site-width footer-grid">
        <div>
          <Brand />
          <p>{tr('Jasa Bayar & Jasa Convert PayPal')} {tr('cepat, mudah, dan terpercaya.')}</p>
          <div className="footer-social">
            <a aria-label="WhatsApp Done Cogel" href={whatsappUrl('Halo Admin Done Cogel')} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /></a>
          </div>
        </div>
        <div>
          <h4>{tr('Layanan')}</h4>
          <Link to="/jasa-bayar">{tr('Jasa Bayar Belanja')}</Link>
          <Link to="/convert">{tr('Convert PayPal ke Rupiah')}</Link>
          <Link to="/lacak">{tr('Lacak Pesanan')}</Link>
          <Link to="/ulasan">{tr('Ulasan Pelanggan')}</Link>
          <Link to="/akun">{tr('Akun Saya')}</Link>
        </div>
        <div>
          <h4>{tr('Informasi')}</h4>
          <Link to="/blog">{tr('Blog Edukasi')}</Link>
          <Link to="/panduan">{tr('Panduan')}</Link>
          <Link to="/tutorial">{tr('Tutorial')}</Link>
          <Link to="/berita">{tr('Warta PayPal')}</Link>
          <Link to="/faq">{tr('FAQ & Ketentuan')}</Link>
        </div>
        <div>
          <h4>{tr('Kontak')}</h4>
          <Link to="/tentang">{tr('Tentang Kami')}</Link>
          <Link to="/lokasi">{tr('Lokasi & Kontak')}</Link>
          <Link to="/lapor">{tr('Keluhan Pelanggan')}</Link>
          <a href="mailto:support@donecogel.com"><Mail size={14} /> support@donecogel.com</a>
          <p><Clock size={14} /> {tr('Senin – Sabtu')} 08.00 – 22.00 WIB<br />{tr('Minggu / Hari Libur')} 10.00 – 20.00 WIB</p>
        </div>
      </div>
      <div className="site-width footer-bottom">
        <span>© {new Date().getFullYear()} {tr('Done Cogel. Hak cipta dilindungi.')}</span>
        <span>{tr('Layanan independen. Tidak berafiliasi dengan PayPal.')}</span>
      </div>
    </footer>
  );
}

export function ContactLink({ service, label = 'Konsultasi via WhatsApp' }: { service: string; label?: string }) {
  const { tr } = usePreferences();
  return (
    <Button asChild size="lg">
      <a href={whatsappUrl(tr('Halo Admin Done Cogel, saya ingin konsultasi tentang') + ` ${tr(service)}.`)} target="_blank" rel="noopener noreferrer">
        <MessageCircle />{tr(label)}<ArrowRight />
      </a>
    </Button>
  );
}

export function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  const { tr } = usePreferences();
  return (
    <div className="page-heading">
      <span className="eyebrow">{tr(eyebrow)}</span>
      <h1>{tr(title)}</h1>
      <p>{tr(description)}</p>
    </div>
  );
}
