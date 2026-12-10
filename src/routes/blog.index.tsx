import { createFileRoute } from '@tanstack/react-router';
import { ArticleList } from '@/components/content-page';
import { pageMetadata } from '@/lib/metadata';
import { blogArticles } from '@/lib/articles';

const TITLE = 'Blog Top Up & Edukasi Dompet Digital USD';
const DESCRIPTION = 'Artikel seputar top up saldo USD, rate, metode pembayaran, dan keamanan akun Dompet Digital USD.';

export const Route = createFileRoute('/blog/')({
  head: () => pageMetadata(TITLE, DESCRIPTION, '/blog'),
  component: () => <ArticleList title={TITLE} description={DESCRIPTION} eyebrow="BLOG EDUKASI" articles={blogArticles} />,
});
