import { PreferenceControls, usePreferences } from '@/components/preferences';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Send,
  MessageCircle,
  ArrowDownUp,
  ShieldCheck,
  BadgeDollarSign,
  Wallet,
  Zap,
  Mail,
  Clock,
  Star,
  Newspaper,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TELEGRAM_URL, whatsappUrl } from '@/lib/paypal';

export const benefits = [
  { title: 'Rate Rp 18.500 per USD', text: 'Satu rate untuk semua nominal top up. Total pembayaran terlihat sebelum Anda memesan.', icon: BadgeDollarSign, tag: 'Rate top up' },
  { title: 'Proses 5–15 menit', text: 'Saldo dikirim ke email PayPal Anda setelah pembayaran tervalidasi oleh admin.', icon: Zap },
  { title: 'Bayar pakai bank & e-wallet', text: 'BCA, Mandiri, BNI, BRI, DANA, OVO, GoPay, dan ShopeePay.', icon: Wallet },
  { title: 'Pesanan bisa dilacak', text: 'Setiap top up mendapat ID transaksi untuk memantau status pesanan.', icon: Search },
];

export function SiteHeader() {
  const { tr } = usePreferences();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-width nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><ArrowDownUp size={23} strokeWidth={3}/></span>
          <span>done<span className="text-primary">cogel</span><small>TOP UP SALDO PAYPAL</small></span>
        </Link>
        
        {/* Navigasi Desktop Publik */}
        <nav className="desktop-nav" aria-label={tr("Navigasi utama")}>
          <Link to="/" activeProps={{ className: 'nav-active' }} activeOptions={{exact:true}}>{tr("Beranda")}</Link>
          
<Link to="/" hash="kalkulator">{tr("Top Up PayPal")}</Link>

          <Link to="/lacak">{tr("Lacak Pesanan")}</Link>
          <Link to="/ulasan">{tr("Ulasan ⭐")}</Link>
          <Link to="/berita">{tr("Warta PayPal")}</Link>
          <Link to="/blog">{tr("Blog Edukasi")}</Link>
          <Link to="/panduan">{tr("Panduan")}</Link>
        </nav>

        {/* Kontrol Bahasa dan Mode Gelap */}
        <PreferenceControls/>

        <Button asChild className="header-contact">
          <a href={whatsappUrl('Halo Admin Done Cogel, saya ingin top up saldo PayPal.')} target="_blank" rel="noopener noreferrer">
            <MessageCircle/>{tr("Hubungi Admin")}
          </a>
        </Button>

        {/* Tombol Menu HP */}
        <Button variant="ghost" size="icon" className="mobile-menu-toggle" aria-label={open ? tr("Tutup menu") : tr("Buka menu")} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </Button>
      </div>

      {/* Navigasi Layar HP (Mobile) Tanpa Tombol Admin */}
      {open && (
        <nav className="mobile-nav" aria-label={tr("Navigasi seluler")}>
          <Link to="/" onClick={() => setOpen(false)}>{tr("Beranda")}</Link>
          <Link to="/lacak" onClick={() => setOpen(false)} style={{ color: 'var(--primary)', fontWeight: 800 }}>
            <Search size={15}/> {tr("Lacak Transaksi")}
          </Link>
          <Link to="/ulasan" onClick={() => setOpen(false)} style={{ color: '#f59e0b', fontWeight: 800 }}>
            <Star size={15} fill="#f59e0b"/> {tr("Ulasan & Rating Pelanggan")}
          </Link>
          <Link to="/berita" onClick={() => setOpen(false)} style={{ fontWeight: 800 }}>
            <Newspaper size={15}/> {tr("Warta & Info PayPal")}
          </Link>
          <Link to="/blog" onClick={() => setOpen(false)}>{tr("Blog Edukasi")}</Link>
          <Link to="/" hash="kalkulator" onClick={() => setOpen(false)}>{tr("Top Up PayPal")}</Link>
          <Link to="/panduan" onClick={() => setOpen(false)}>{tr("Panduan")}</Link>
          <Link to="/tentang" onClick={() => setOpen(false)}>{tr("Tentang Kami")}</Link>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">{tr("Testimoni Telegram")} <Send size={15}/></a>
        </nav>
      )}
    </header>
  );
}

export function BenefitsSection() {
  const { tr } = usePreferences();
  return (
    <section className="section site-width" id="keunggulan">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{tr("KENAPA TOP UP DI SINI")}</span>
          <h2>{tr("Top up saldo PayPal,")}<br/>{tr("tanpa ribet.")}</h2>
        </div>
        <p>{tr("Satu layanan, satu rate, satu alur yang jelas.")}<br/>{tr("Anda bayar Rupiah, saldo masuk ke PayPal Anda.")}</p>
      </div>
      <div className="service-grid">
        {benefits.map((s, i) => (
          <div key={s.title} className={`service-item service-${i}`}>
            <div className="service-top">
              <span className="service-icon"><s.icon size={24}/></span>
              {s.tag && <span className="service-tag">{tr(s.tag)}</span>}
            </div>
            <h3>{tr(s.title)}</h3>
            <p>{tr(s.text)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TelegramSection() {
  const { tr } = usePreferences();
  return (
    <section className="telegram-section">
      <div className="site-width telegram-inner">
        <div>
          <span className="eyebrow">{tr("BUKTI TRANSAKSI, BUKAN SEKADAR JANJI")}</span>
          <h2>{tr("Kenali kami dari")}<br/>{tr("cerita pelanggan.")}</h2>
          <p>{tr("Lihat testimoni dan dokumentasi transaksi Done Cogel")}<br/>{tr("langsung di Telegram kami.")}</p>
          <Button asChild variant="telegram" size="lg">
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"><Send/>{tr("Lihat Testimoni Telegram")} <ArrowUpRight/></a>
          </Button>
        </div>
        <a className="telegram-profile" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
          <span className="telegram-avatar"><Send size={40}/></span>
          <span className="telegram-profile-name">Done Cogel <ShieldCheck size={18}/></span>
          <span className="telegram-handle">@paypaldonecogel</span>
          <span className="telegram-profile-label">{tr("Testimoni & dokumentasi transaksi")}</span>
          <span className="telegram-profile-bottom">{tr("Buka di Telegram")} <ArrowUpRight size={16}/></span>
        </a>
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
          <Link to="/" className="brand">
            <span className="brand-mark"><ArrowDownUp size={23}/></span>
            <span>done<span className="text-primary">cogel</span></span>
          </Link>
          <p>{tr("Jasa top up saldo PayPal")}<br/>{tr("cepat, mudah, dan terpercaya.")}</p>
          <div className="footer-social">
            <a aria-label="Telegram Done Cogel" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"><Send size={18}/></a>
            <a aria-label="WhatsApp Done Cogel" href={whatsappUrl('Halo Admin Done Cogel')} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/></a>
          </div>
        </div>
        <div>
          <h4>{tr("Fitur & Layanan")}</h4>
          <Link to="/" hash="kalkulator">{tr("Top Up Saldo PayPal")}</Link>
          <Link to="/lacak">{tr("Lacak Transaksi")}</Link>
          <Link to="/ulasan">{tr("Ulasan Pelanggan")}</Link>
          <Link to="/berita">{tr("Warta Harian")}</Link>
        </div>
        <div>
          <h4>{tr("Informasi")}</h4>
          <Link to="/tentang">{tr("Tentang Kami")}</Link>
          <Link to="/panduan">{tr("Master Guide")}</Link>
          <Link to="/blog">{tr("Blog Edukasi")}</Link>
          <Link to="/faq">{tr("FAQ & Ketentuan")}</Link>
          <Link to="/lokasi">{tr("Lokasi & Kontak")}</Link>
        </div>
        <div>
          <h4>{tr("Jam Operasional")}</h4>
          <p><Clock size={14}/>{tr("Senin – Sabtu")}<br/><strong>08.00 – 22.00 WIB</strong></p>
          <p>{tr("Minggu / Hari Libur")}<br/><strong>10.00 – 20.00 WIB</strong></p>
          <a href="mailto:support@donecogel.com"><Mail size={14}/> support@donecogel.com</a>
        </div>
      </div>
      <div className="site-width footer-bottom">
        <span>© {new Date().getFullYear()} {tr("Done Cogel. Hak cipta dilindungi.")}</span>
        <span>{tr("Layanan independen. Tidak berafiliasi dengan PayPal.")}</span>
      </div>
    </footer>
  );
}

export function ContactLink({ service, label = 'Konsultasi via WhatsApp' }: {service:string; label?:string}) {
  const { tr } = usePreferences();
  return (
    <Button asChild size="lg">
      <a href={whatsappUrl(tr("Halo Admin Done Cogel, saya ingin konsultasi tentang") + ` ${tr(service)}.`)} target="_blank" rel="noopener noreferrer">
        <MessageCircle/>{tr(label)}<ArrowRight/>
      </a>
    </Button>
  );
}

export function PageHeading({ eyebrow, title, description }: {eyebrow:string;title:string;description:string}) {
  const { tr } = usePreferences();
  return (
    <div className="page-heading">
      <span className="eyebrow">{tr(eyebrow)}</span>
      <h1>{tr(title)}</h1>
      <p>{tr(description)}</p>
    </div>
  );
}
