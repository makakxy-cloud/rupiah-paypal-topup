import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pageMetadata } from '@/lib/metadata';
import content from '@/data/source-content.json';
export const Route = createFileRoute('/blog')({head:()=>pageMetadata('Blog Top Up & Edukasi PayPal','Artikel seputar top up saldo PayPal, rate, metode pembayaran, dan keamanan akun PayPal.'),component:Page});
function Page(){return <ContentPage title={'Blog Top Up & Edukasi PayPal'} description={'Artikel seputar top up saldo PayPal, rate, metode pembayaran, dan keamanan akun PayPal.'} eyebrow={'BLOG EDUKASI'} items={content.blogsData} inquiry={false}/>;}
