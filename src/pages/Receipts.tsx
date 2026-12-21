import { Link } from 'react-router-dom';
import { Receipt } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageShell } from '@/components/PageShell';

export default function Receipts() {
  usePageMeta(
    'Receipts',
    'No Tadbuy placement receipts have been published. A receipt will show what ran, the dates it was checked, and what it does not prove.',
  );

  return (
    <PageShell
      title="Receipts"
      description="A public receipt is how a finished placement is shown. None have been published."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Receipts' }]}
      showDemoBadge
    >
      <div className="rounded-2xl border border-border bg-card p-5" data-testid="receipt-empty">
        <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <Receipt className="h-4 w-4" />
        </div>
        <p className="text-sm font-bold text-text">No receipts yet</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          When a placement is delivered, this page will name what ran, the dates it was checked, and a screenshot.
          It will not claim views, clicks, traffic quality, or results.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          This preview does not take payment and does not create an invoice.
        </p>
        <Link to="/marketplace" className="mt-4 inline-block text-xs font-semibold text-accent hover:underline">
          Back to the marketplace
        </Link>
      </div>
    </PageShell>
  );
}
