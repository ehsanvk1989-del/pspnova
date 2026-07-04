import { useState } from 'react';
import {
  KeyRound,
  RefreshCw,
  Ban,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { CopyButton } from '../../components/CopyButton';
import { apiKeyPair } from '../../utils/ids';
import { formatDate, formatRelative, maskSecret } from '../../utils/format';
import type { ApiKey } from '../../types';

function KeyRow({
  apiKey,
  onRegenerate,
  onToggleDisabled,
}: {
  apiKey: ApiKey;
  onRegenerate: (k: ApiKey) => void;
  onToggleDisabled: (k: ApiKey) => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const disabled = apiKey.status === 'disabled';

  return (
    <div className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
            <KeyRound size={17} />
          </span>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              {apiKey.label}
              <StatusBadge status={apiKey.status} />
            </p>
            <p className="text-xs text-slate-400">
              Created {formatDate(apiKey.createdAt)} ·{' '}
              {apiKey.lastUsedAt
                ? `last used ${formatRelative(apiKey.lastUsedAt)}`
                : 'never used'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<RefreshCw size={14} />}
            onClick={() => onRegenerate(apiKey)}
          >
            Regenerate
          </Button>
          <Button
            variant={disabled ? 'outline' : 'ghost'}
            size="sm"
            leftIcon={disabled ? <CheckCircle2 size={14} /> : <Ban size={14} />}
            onClick={() => onToggleDisabled(apiKey)}
          >
            {disabled ? 'Enable' : 'Disable'}
          </Button>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-16 shrink-0 text-xs font-medium text-slate-500">
            Public
          </span>
          <code className="flex-1 truncate rounded-md bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700">
            {apiKey.publicKey}
          </code>
          <CopyButton value={apiKey.publicKey} />
        </div>
        <div className="flex items-center gap-2">
          <span className="w-16 shrink-0 text-xs font-medium text-slate-500">
            Secret
          </span>
          <code className="flex-1 truncate rounded-md bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700">
            {revealed ? apiKey.secretKey : maskSecret(apiKey.secretKey)}
          </code>
          <button
            onClick={() => setRevealed((v) => !v)}
            className="rounded-lg border border-slate-300 bg-white p-2 text-slate-500 hover:bg-slate-50"
            title={revealed ? 'Hide' : 'Reveal'}
          >
            {revealed ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
          <CopyButton value={apiKey.secretKey} />
        </div>
      </div>
    </div>
  );
}

export function ApiKeys() {
  const { apiKeys, setApiKeys, setActivityLogs, currentMerchant } = useDemo();
  const { toast } = useToast();
  const [pendingRegen, setPendingRegen] = useState<ApiKey | null>(null);

  const logActivity = (action: string, key: ApiKey, description: string) =>
    setActivityLogs((prev) => [
      {
        id: `act_${Date.now()}`,
        actor: currentMerchant.id,
        action,
        entityType: 'api_key',
        entityId: key.id,
        description,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);

  const doRegenerate = (key: ApiKey) => {
    const mode = key.id.includes('test') ? 'test' : 'live';
    const pair = apiKeyPair(mode);
    setApiKeys((prev) =>
      prev.map((k) =>
        k.id === key.id
          ? {
              ...k,
              publicKey: pair.publicKey,
              secretKey: pair.secretKey,
              status: 'active',
              createdAt: new Date().toISOString(),
              lastUsedAt: null,
            }
          : k,
      ),
    );
    logActivity('API key regenerated', key, `${key.label} secret regenerated`);
    setPendingRegen(null);
    toast({
      title: 'Key regenerated',
      description: `${key.label} now has a new secret. Update your integration.`,
      tone: 'success',
    });
  };

  const toggleDisabled = (key: ApiKey) => {
    const next = key.status === 'disabled' ? 'active' : 'disabled';
    setApiKeys((prev) =>
      prev.map((k) => (k.id === key.id ? { ...k, status: next } : k)),
    );
    logActivity(
      next === 'disabled' ? 'API key disabled' : 'API key enabled',
      key,
      `${key.label} ${next === 'disabled' ? 'disabled' : 're-enabled'} by merchant`,
    );
    toast({
      title: next === 'disabled' ? 'Key disabled' : 'Key enabled',
      description: `${key.label} is now ${next}.`,
      tone: next === 'disabled' ? 'warning' : 'success',
    });
  };

  return (
    <div className="space-y-5">
      <Card className="border-primary-100 bg-primary-50/40 p-5">
        <div className="flex items-start gap-3">
          <KeyRound size={18} className="mt-0.5 text-primary-600" />
          <div>
            <p className="text-sm font-medium text-slate-900">
              Keep your secret keys safe
            </p>
            <p className="text-sm text-slate-500">
              Secret keys are shown masked. Regenerating a key immediately
              invalidates the previous secret. All actions here are simulated.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="API keys"
          subtitle="Credentials for your PayNova integration"
        />
        <div className="divide-y divide-slate-100">
          {apiKeys.map((key) => (
            <KeyRow
              key={key.id}
              apiKey={key}
              onRegenerate={setPendingRegen}
              onToggleDisabled={toggleDisabled}
            />
          ))}
        </div>
      </Card>

      <Modal
        open={!!pendingRegen}
        onClose={() => setPendingRegen(null)}
        title="Regenerate key"
        description={
          pendingRegen
            ? `This will invalidate the current secret for ${pendingRegen.label} and issue a new one. This is simulated — no real key is affected.`
            : ''
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setPendingRegen(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              leftIcon={<RefreshCw size={15} />}
              onClick={() => pendingRegen && doRegenerate(pendingRegen)}
            >
              Regenerate key
            </Button>
          </>
        }
      />
    </div>
  );
}
