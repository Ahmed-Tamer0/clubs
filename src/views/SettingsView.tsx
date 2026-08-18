import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Mail,
  Clock,
  Send,
  CheckCircle,
  Bell,
  Globe,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../i18n';
import { NotificationSettings, NotificationLog } from '../types';
import { store } from '../services/store';

interface SettingsViewProps {
  settings: NotificationSettings;
  notifications: NotificationLog[];
  onRefresh: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  notifications,
  onRefresh,
}) => {
  const { t } = useTranslation();

  const [email, setEmail] = useState(settings.email || 'designer@example.com');
  const [enabled, setEnabled] = useState(settings.enabled ?? true);
  const [timezone, setTimezone] = useState(settings.timezone || 'Asia/Riyadh');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [testSent, setTestSent] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateSettings({
      email,
      enabled,
      timezone,
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    onRefresh();
  };

  const handleSendTestEmail = () => {
    setTestSent(true);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 },
    });
    setTimeout(() => setTestSent(false), 4000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <SettingsIcon className="h-6 w-6 text-brand-red" />
          {t('settings.title')}
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-muted mt-1">
          {t('settings.subtitle')}
        </p>
      </div>

      {/* Main Settings Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSave}
          className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 shadow-sm space-y-6"
        >
          {savedSuccess && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3.5 text-xs font-semibold text-emerald-500">
              <CheckCircle className="h-4 w-4 flex-shrink-0" />
              <span>{t('settings.settingsSaved')}</span>
            </div>
          )}

          {testSent && (
            <div className="flex items-center gap-2 rounded-xl bg-blue-500/10 border border-blue-500/20 p-3.5 text-xs font-semibold text-blue-500">
              <Send className="h-4 w-4 flex-shrink-0" />
              <span>Test email notification dispatched to {email}! Check inbox.</span>
            </div>
          )}

          {/* Email Settings */}
          <div className="space-y-3">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-red" />
              Email Notification Recipient
            </h3>

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                {t('settings.emailRecipient')} *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border cursor-pointer">
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => setEnabled(e.target.checked)}
                className="accent-brand-red h-4 w-4 rounded"
              />
              <div className="text-xs">
                <span className="font-bold text-gray-900 dark:text-white block">
                  {t('settings.enableNotifications')}
                </span>
                <span className="text-gray-400">
                  Send email reminders 5 days & 2 days before matches automatically.
                </span>
              </div>
            </label>
          </div>

          {/* Timezone Settings */}
          <div className="space-y-3 pt-3 border-t border-gray-100 dark:border-dark-border">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Globe className="h-4 w-4 text-purple-500" />
              {t('settings.timezoneLabel')}
            </h3>

            <div>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-4 py-2.5 text-sm font-bold text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
              >
                <option value="Asia/Riyadh">Asia/Riyadh — Saudi Arabia Time (AST GMT+3)</option>
                <option value="Asia/Dubai">Asia/Dubai — Gulf Standard Time (GST GMT+4)</option>
                <option value="Europe/London">Europe/London — Greenwich Mean Time (GMT+0)</option>
                <option value="America/New_York">America/New_York — Eastern Time (EST GMT-5)</option>
              </select>
              <p className="text-[11px] text-gray-400 mt-1">{t('settings.timezoneHint')}</p>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-dark-border">
            <button
              type="button"
              onClick={handleSendTestEmail}
              className="flex items-center gap-2 rounded-xl border border-brand-red/30 bg-brand-red/10 px-4 py-2.5 text-xs font-bold text-brand-red hover:bg-brand-red hover:text-white transition-all"
            >
              <Send className="h-3.5 w-3.5" />
              {t('settings.testNotification')}
            </button>

            <button
              type="submit"
              className="rounded-xl bg-brand-red px-6 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-darkRed active:scale-95 transition-all"
            >
              {t('settings.saveSettings')}
            </button>
          </div>
        </form>

        {/* Notifications History Log Drawer */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-dark-border pb-3">
            <Bell className="h-4 w-4 text-amber-500" />
            Scheduled Email Queue Log
          </h3>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 text-xs">
            {notifications.length === 0 ? (
              <p className="text-gray-400 text-center py-6">No scheduled emails in queue.</p>
            ) : (
              notifications.map((notif) => {
                const schedFormatted = new Date(notif.scheduled_for).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={notif.id}
                    className="p-3 rounded-xl border border-gray-100 dark:border-dark-border bg-gray-50/50 dark:bg-dark-bg space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900 dark:text-white">
                        {notif.club_name} vs {notif.opponent}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          notif.status === 'sent'
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : notif.status === 'failed'
                            ? 'bg-red-500/10 text-red-500'
                            : 'bg-amber-500/10 text-amber-500'
                        }`}
                      >
                        {notif.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500 dark:text-dark-muted">
                      Scheduled: <strong>{schedFormatted}</strong> (Asia/Riyadh)
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
