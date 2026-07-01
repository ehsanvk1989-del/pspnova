import { useParams } from 'react-router-dom';
import { PagePlaceholder } from '../../components/PagePlaceholder';

export function TransactionDetails() {
  const { transactionId } = useParams();
  return (
    <PagePlaceholder
      title="Transaction Details"
      description={`Full detail view for ${transactionId ?? 'a transaction'} — summary, customer, method, timeline, webhook status, risk and refund — arrives in Phase 2.`}
      phase="Phase 2"
    />
  );
}
