import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pageMetadata } from '@/lib/metadata';
import content from '@/data/source-content.json';
export const Route = createFileRoute('/panduan')({head:()=>pageMetadata('Panduan Top Up Saldo PayPal','Panduan lengkap top up saldo PayPal di Indonesia: cara kerja, rate, metode pembayaran, dan keamanan transaksi.'),component:Page});
function Page(){return <ContentPage title={'Panduan Top Up Saldo PayPal'} description={'Panduan lengkap top up saldo PayPal di Indonesia: cara kerja, rate, metode pembayaran, dan keamanan transaksi.'} eyebrow={'PUSAT BANTUAN'} items={content.education} inquiry={false}/>;}
