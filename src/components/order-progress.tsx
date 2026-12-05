import { Check, X } from 'lucide-react';
import { ORDER_STEPS, completedSteps } from '@/lib/orders';
import { usePreferences } from '@/components/preferences';

export function StatusBadge({ status }: { status: string }) {
  const { tr } = usePreferences();
  const tone = status === 'Selesai' ? 'done' : status === 'Dibatalkan' ? 'cancelled' : status === 'Memvalidasi Pembayaran' ? 'checking' : 'waiting';
  return <span className={`status-badge status-${tone}`}>{tr(status)}</span>;
}

export function OrderProgress({ status }: { status: string }) {
  const { tr } = usePreferences();
  if (status === 'Dibatalkan') {
    return <p className="form-error"><X size={16} /> {tr('Pesanan ini dibatalkan. Hubungi admin bila Anda sudah membayar.')}</p>;
  }
  const done = completedSteps(status);
  return (
    <ol className="progress-steps">
      {ORDER_STEPS.map((step, i) => {
        const state = i < done ? 'done' : i === done ? 'current' : 'todo';
        return (
          <li key={step.title} className={`progress-${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="progress-dot">{state === 'done' ? <Check size={14} /> : i + 1}</span>
            <div><strong>{tr(step.title)}</strong><p>{tr(step.text)}</p></div>
          </li>
        );
      })}
    </ol>
  );
}
