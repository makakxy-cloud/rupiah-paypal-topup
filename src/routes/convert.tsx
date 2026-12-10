import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Globe2, Info, Landmark, ShieldCheck, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ConvertCalculator } from '@/components/convert-calculator';
import { ConvertFlow } from '@/components/convert-flow';
import { ArticleCard } from '@/components/content-page';
import { PageHeading } from '@/components/site';
import { usePreferences } from '@/components/preferences';
import { articles } from '@/lib/articles';
import { pageMetadata, SITE_URL } from '@/lib/metadata';

const TITLE = 'Convert Saldo USD ke Rupiah';
const DESCRIPTION = 'Convert saldo USD ke Rupiah via Teman & Keluarga (Friends & Family) dan cairkan ke BCA, Mandiri, BNI, BRI, DANA, OVO, GoPay, atau ShopeePay dalam 5–15 menit. Layanan independen, tidak terafiliasi dengan penyedia dompet digital mana pun.';

export const Route = createFileRoute('/convert')({
  head: () => {
    const base = pageMetadata(TITLE, DESCRIPTION, '/convert');
    return {
      ...base,
      scripts: [{
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/convert`,
          areaServed: 'ID',
          provider: { '@type': 'Organization', name: 'JasaTopPay (Done Cogel)', url: `${SITE_URL}/` },
        }),
      }],
    };
  },
  component: ConvertPage,
});

const POINTS = [
  { t: 'Terima pembayaran dari luar negeri', d: 'Klien membayar ke Dompet Digital USD Anda, lalu saldo itu Anda convert menjadi Rupiah.', icon: Globe2 },
  { t: 'Cair ke bank atau e-wallet', d: 'BCA, Mandiri, BNI, BRI, DANA, OVO, GoPay, dan ShopeePay.', icon: Landmark },
  { t: 'Proses 5–15 menit', d: 'Rupiah ditransfer setelah saldo USD Anda diterima dan divalidasi admin.', icon: Timer },
  { t: 'Wajib kirim via Teman & Keluarga', d: 'Pengiriman wajib memilih Friends & Family agar saldo tidak ditahan 21 hari oleh Dompet Digital USD.', icon: ShieldCheck },
];

function ConvertPage() {
  const { tr } = usePreferences();
  const related = articles.filter((a) => a.topic === 'Convert Saldo USD');

  return (
    <main className="site-width section">
      <PageHeading eyebrow="CONVERT SALDO USD" title={TITLE} description="Ubah saldo USD hasil pembayaran dari luar negeri menjadi Rupiah di rekening atau e-wallet Anda." />

      <p className="disclaimer-note" role="note"><Info size={18} aria-hidden="true" /><span>{tr('Jasa convert ini adalah layanan independen. Kami tidak terafiliasi, tidak disponsori, dan tidak didukung oleh penyedia dompet digital mana pun.')}</span></p>

      <div className="convert-grid">
        <ConvertCalculator />
        <div>
          <ul className="point-list">
            {POINTS.map((p) => (
              <li key={p.t}>
                <span className="bento-icon"><p.icon size={22} /></span>
                <div><h3>{tr(p.t)}</h3><p>{tr(p.d)}</p></div>
              </li>
            ))}
          </ul>

          <h2 className="sub-heading">{tr('Panduan Kirim di Dompet Digital USD (Wajib Teman & Keluarga)')}</h2>
          <ol className="plain-steps">
            <li>{tr('Buat pesanan di kalkulator lalu konfirmasi rate dan email Dompet Digital USD tujuan ke admin via WhatsApp.')}</li>
            <li>{tr('Buka situs resmi dompet digital Anda atau aplikasi Dompet Digital USD, lalu masuk ke menu Kirim & Minta (Send & Request).')}</li>
            <li>{tr('Masukkan email Dompet Digital USD tujuan dari admin dan ketik nominal USD sesuai pesanan.')}</li>
            <li>{tr('Pada pilihan jenis pembayaran, wajib pilih "Untuk teman dan keluarga" (Sending to a friend / Friends & Family) — jangan pilih Barang & Jasa.')}</li>
            <li>{tr('Periksa ringkasan lalu kirim saldo, kemudian kirim screenshot bukti transfer ke WhatsApp admin.')}</li>
            <li>{tr('Admin memvalidasi saldo masuk dan mentransfer Rupiah ke rekening atau e-wallet Anda.')}</li>
          </ol>

          <p className="subtle-note pay-note">
            {tr('Penting: jika dikirim sebagai Barang & Jasa (Goods & Services), dana bisa tertahan hingga 21 hari oleh sistem Dompet Digital USD sehingga pencairan ikut tertunda. Kami tidak pernah meminta kata sandi atau kode OTP Dompet Digital USD Anda.')}
          </p>
          <Button asChild variant="outline"><Link to="/lacak">{tr('Lacak Pesanan')} <ArrowRight /></Link></Button>
        </div>
      </div>

      <ConvertFlow />

      {related.length > 0 && (
        <section className="related" aria-labelledby="convert-articles">
          <h2 id="convert-articles">{tr('Artikel tentang convert saldo USD')}</h2>
          <div className="article-grid">{related.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </section>
      )}
    </main>
  );
}
