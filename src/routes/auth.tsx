import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { LogIn, Mail, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { useAuth } from '@/components/auth-provider';
import { usePreferences } from '@/components/preferences';

export const Route = createFileRoute('/auth')({
  head: () => ({
    meta: [
      { title: 'Masuk atau Daftar — Done Cogel' },
      { name: 'description', content: 'Masuk ke akun Done Cogel untuk melihat riwayat dan status pesanan top up saldo PayPal Anda.' },
      { property: 'og:title', content: 'Masuk atau Daftar — Done Cogel' },
      { property: 'og:description', content: 'Masuk untuk melihat riwayat dan status pesanan top up saldo PayPal Anda.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'robots', content: 'noindex, follow' },
    ],
  }),
  component: AuthPage,
});

type Mode = 'masuk' | 'daftar' | 'lupa';

function AuthPage() {
  const { tr } = usePreferences();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('masuk');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // After signing in (form or Google), continue to the account page.
  useEffect(() => {
    if (user) void navigate({ to: '/akun', replace: true });
  }, [user, navigate]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      if (mode === 'masuk') {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) setError(tr('Email atau kata sandi salah, atau email belum dikonfirmasi.'));
      } else if (mode === 'daftar') {
        const { data, error: err } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin, data: { full_name: name.trim(), whatsapp: whatsapp.trim() } },
        });
        if (err) setError(tr('Pendaftaran gagal. Periksa email dan gunakan kata sandi minimal 8 karakter.'));
        else if (!data.session) setNotice(tr('Pendaftaran berhasil. Buka email Anda dan klik tautan konfirmasi untuk mengaktifkan akun.'));
      } else {
        const { error: err } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (err) setError(tr('Tautan tidak dapat dikirim. Coba lagi beberapa saat.'));
        else setNotice(tr('Jika email terdaftar, tautan untuk mengganti kata sandi sudah dikirim.'));
      }
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError('');
    const result = await lovable.auth.signInWithOAuth('google', { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) setError(tr('Masuk dengan Google gagal. Coba lagi.'));
  };

  const title = mode === 'masuk' ? 'Masuk ke akun Anda' : mode === 'daftar' ? 'Buat akun baru' : 'Lupa kata sandi';

  return (
    <main className="site-width auth-shell">
      <div className="panel auth-card">
        <span className="eyebrow">{tr('AKUN DONE COGEL')}</span>
        <h1>{tr(title)}</h1>
        <p className="muted">{tr('Pantau semua pesanan top up saldo PayPal Anda di satu tempat.')}</p>

        {mode !== 'lupa' && (
          <div className="segmented" role="tablist" aria-label={tr('Pilih masuk atau daftar')}>
            <button type="button" role="tab" aria-selected={mode === 'masuk'} onClick={() => { setMode('masuk'); setError(''); setNotice(''); }}>{tr('Masuk')}</button>
            <button type="button" role="tab" aria-selected={mode === 'daftar'} onClick={() => { setMode('daftar'); setError(''); setNotice(''); }}>{tr('Daftar')}</button>
          </div>
        )}

        <form className="form-stack" onSubmit={submit}>
          {mode === 'daftar' && (
            <>
              <label className="field"><span>{tr('Nama lengkap')}</span>
                <input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label className="field"><span>{tr('Nomor WhatsApp')}</span>
                <input required inputMode="tel" pattern="\+?[0-9 \-]{8,20}" autoComplete="tel" placeholder="08xxxxxxxxxx" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} /></label>
            </>
          )}
          <label className="field"><span>Email</span>
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          {mode !== 'lupa' && (
            <label className="field"><span>{tr('Kata sandi')}</span>
              <input type="password" required minLength={8} autoComplete={mode === 'masuk' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
          )}
          {error && <p className="form-error" role="alert">{error}</p>}
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <Button type="submit" size="lg" disabled={busy}>
            {mode === 'masuk' ? <LogIn /> : mode === 'daftar' ? <UserPlus /> : <Mail />}
            {busy ? tr('Memproses…') : tr(mode === 'masuk' ? 'Masuk' : mode === 'daftar' ? 'Daftar' : 'Kirim tautan')}
          </Button>
        </form>

        {mode !== 'lupa' && (
          <>
            <div className="divider"><span>{tr('atau')}</span></div>
            <Button type="button" variant="outline" size="lg" onClick={google} className="w-full">{tr('Lanjutkan dengan Google')}</Button>
          </>
        )}

        <p className="auth-foot">
          {mode === 'lupa'
            ? <button type="button" className="text-link" onClick={() => { setMode('masuk'); setNotice(''); setError(''); }}>{tr('Kembali ke halaman masuk')}</button>
            : <button type="button" className="text-link" onClick={() => { setMode('lupa'); setNotice(''); setError(''); }}>{tr('Lupa kata sandi?')}</button>}
          <Link to="/lacak" className="text-link">{tr('Lacak pesanan tanpa akun')}</Link>
        </p>
      </div>
    </main>
  );
}
