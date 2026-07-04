import { Badge, type BadgeTone } from './ui/Badge';

// Central mapping of every status string in the domain to a badge tone + label.
// Reused across transactions, webhooks, settlements, links, merchants and risk.
const TONES: Record<string, BadgeTone> = {
  // Transaction
  succeeded: 'success',
  failed: 'danger',
  pending: 'warning',
  cancelled: 'neutral',
  refunded: 'info',
  chargeback: 'danger',
  // Webhook delivery
  delivered: 'success',
  retrying: 'warning',
  // Settlement
  paid: 'success',
  in_transit: 'info',
  // Payment link
  active: 'success',
  expired: 'neutral',
  // API key / merchant
  disabled: 'neutral',
  suspended: 'danger',
  // Risk
  low: 'success',
  medium: 'warning',
  high: 'danger',
  critical: 'danger',
};

const LABELS: Record<string, string> = {
  in_transit: 'In transit',
};

function labelFor(status: string): string {
  if (LABELS[status]) return LABELS[status];
  return status.charAt(0).toUpperCase() + status.slice(1).replace(/_/g, ' ');
}

interface StatusBadgeProps {
  status: string;
  dot?: boolean;
}

export function StatusBadge({ status, dot = true }: StatusBadgeProps) {
  return (
    <Badge tone={TONES[status] ?? 'neutral'} dot={dot}>
      {labelFor(status)}
    </Badge>
  );
}
