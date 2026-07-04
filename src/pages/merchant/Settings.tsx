import { useMemo, useState } from 'react';
import { Save, Lock, RotateCcw } from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { cn } from '../../utils/cn';
import type { Currency, MerchantSettings, NotificationSettings } from '../../types';

const CURRENCY_OPTIONS = [
  { label: 'USD — US Dollar', value: 'USD' },
  { label: 'EUR — Euro', value: 'EUR' },
  { label: 'GBP — British Pound', value: 'GBP' },
  { label: 'AED — UAE Dirham', value: 'AED' },
];

const NOTIFICATION_LABELS: Record<keyof NotificationSettings, string> = {
  paymentSucceeded: 'Payment succeeded',
  paymentFailed: 'Payment failed',
  payoutSent: 'Payout sent',
  weeklySummary: 'Weekly summary email',
};

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between py-2.5"
    >
      <span className="text-sm text-slate-700">{label}</span>
      <span
        className={cn(
          'relative h-5 w-9 rounded-full transition-colors',
          checked ? 'bg-primary-600' : 'bg-slate-300',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform',
            checked ? 'translate-x-4' : 'translate-x-0.5',
          )}
        />
      </span>
    </button>
  );
}

export function Settings() {
  const { settings, setSettings } = useDemo();
  const { toast } = useToast();
  const [draft, setDraft] = useState<MerchantSettings>(settings);
  const [saving, setSaving] = useState(false);

  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(settings),
    [draft, settings],
  );

  const set = <K extends keyof MerchantSettings>(key: K, value: MerchantSettings[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const setNotification = (key: keyof NotificationSettings, value: boolean) =>
    setDraft((d) => ({ ...d, notifications: { ...d.notifications, [key]: value } }));

  const save = () => {
    if (saving) return;
    setSaving(true);
    // Brief simulated save so the action feels real.
    window.setTimeout(() => {
      setSettings(draft);
      setSaving(false);
      toast({
        title: 'Settings saved',
        description: 'Your changes have been persisted.',
        tone: 'success',
      });
    }, 600);
  };

  const reset = () => setDraft(settings);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {/* Business profile */}
          <Card>
            <CardHeader title="Business profile" />
            <div className="space-y-4 p-5">
              <Input
                label="Business name"
                value={draft.businessName}
                onChange={(e) => set('businessName', e.target.value)}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Support email"
                  type="email"
                  value={draft.supportEmail}
                  onChange={(e) => set('supportEmail', e.target.value)}
                />
                <Input
                  label="Statement descriptor"
                  hint="Shown on customer statements"
                  value={draft.statementDescriptor}
                  onChange={(e) => set('statementDescriptor', e.target.value)}
                />
              </div>
            </div>
          </Card>

          {/* Payments config */}
          <Card>
            <CardHeader title="Payments & payouts" />
            <div className="space-y-4 p-5">
              <Input
                label="Webhook URL"
                value={draft.webhookUrl}
                onChange={(e) => set('webhookUrl', e.target.value)}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Select
                  label="Default currency"
                  options={CURRENCY_OPTIONS}
                  value={draft.defaultCurrency}
                  onChange={(e) => set('defaultCurrency', e.target.value as Currency)}
                />
                <Input
                  label="Settlement bank account"
                  value={draft.bankAccount}
                  onChange={(e) => set('bankAccount', e.target.value)}
                />
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader title="Notifications" subtitle="Choose which events email you" />
            <div className="divide-y divide-slate-100 px-5 py-2">
              {(Object.keys(NOTIFICATION_LABELS) as (keyof NotificationSettings)[]).map(
                (key) => (
                  <Toggle
                    key={key}
                    label={NOTIFICATION_LABELS[key]}
                    checked={draft.notifications[key]}
                    onChange={(v) => setNotification(key, v)}
                  />
                ),
              )}
            </div>
          </Card>
        </div>

        {/* Branding */}
        <div className="space-y-5">
          <Card>
            <CardHeader title="Checkout branding" />
            <div className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Brand color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={draft.branding.brandColor}
                    onChange={(e) =>
                      set('branding', { ...draft.branding, brandColor: e.target.value })
                    }
                    className="h-10 w-14 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
                  />
                  <Input
                    value={draft.branding.brandColor}
                    onChange={(e) =>
                      set('branding', { ...draft.branding, brandColor: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Live preview */}
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                  Preview
                </p>
                <div className="rounded-lg border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">{draft.businessName}</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">$149.00</p>
                  <div className="mt-3 h-9 rounded-md border border-slate-200 bg-slate-50" />
                  <button
                    className="mt-2 h-9 w-full rounded-md text-sm font-medium text-white"
                    style={{ backgroundColor: draft.branding.brandColor }}
                  >
                    Pay $149.00
                  </button>
                  <p className="mt-2 flex items-center justify-center gap-1 text-[11px] text-slate-400">
                    <Lock size={10} /> Secured by PayNova
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Sticky save bar */}
      <div className="sticky bottom-4 z-10 flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white/90 px-5 py-3 shadow-card backdrop-blur">
        <p className="text-sm text-slate-500">
          {saving
            ? 'Saving…'
            : dirty
              ? 'You have unsaved changes.'
              : 'All changes saved.'}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={reset}
            disabled={!dirty || saving}
            leftIcon={<RotateCcw size={15} />}
          >
            Discard
          </Button>
          <Button
            size="sm"
            onClick={save}
            disabled={!dirty || saving}
            leftIcon={saving ? <Spinner size={15} /> : <Save size={15} />}
          >
            {saving ? 'Saving…' : 'Save changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}
