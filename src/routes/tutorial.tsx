import { createFileRoute } from '@tanstack/react-router';
import { ContentPage } from '@/components/content-page';
import { pageMetadata } from '@/lib/metadata';
import content from '@/data/source-content.json';
export const Route = createFileRoute('/tutorial')({head:()=>pageMetadata('Tutorial Top Up Saldo USD','Tutorial singkat top up saldo USD: cek email Dompet Digital USD, hitung total, kirim bukti bayar, dan cek saldo masuk.', '/tutorial'),component:Page});
function Page(){return <ContentPage title={'Tutorial Top Up Saldo USD'} description={'Tutorial singkat top up saldo USD: cek email Dompet Digital USD, hitung total, kirim bukti bayar, dan cek saldo masuk.'} eyebrow={'TUTORIAL'} items={content.tutorials}/>;}
