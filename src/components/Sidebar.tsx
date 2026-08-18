import React from 'react';
import {
  LayoutDashboard,
  ShieldAlert,
  FileSpreadsheet,
  CheckSquare,
  Calendar as CalendarIcon,
  History,
  Settings as SettingsIcon,
} from 'lucide-react';
import { useTranslation } from '../i18n';

export type NavTab = 'dashboard' | 'clubs' | 'import' | 'tasks' | 'calendar' | 'history' | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  pendingTasksCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, pendingTasksCount }) => {
  const { t } = useTranslation();

  const navItems = [
    { id: 'dashboard' as NavTab, label: t('nav.dashboard'), icon: LayoutDashboard },
    { id: 'clubs' as NavTab, label: t('nav.clubs'), icon: ShieldAlert },
    { id: 'import' as NavTab, label: t('nav.importFixtures'), icon: FileSpreadsheet, highlight: true },
    { id: 'tasks' as NavTab, label: t('nav.tasks'), icon: CheckSquare, badge: pendingTasksCount },
    { id: 'calendar' as NavTab, label: t('nav.calendar'), icon: CalendarIcon },
    { id: 'history' as NavTab, label: t('nav.history'), icon: History },
    { id: 'settings' as NavTab, label: t('nav.settings'), icon: SettingsIcon },
  ];

  return (
    <aside className="w-full md:w-64 flex-shrink-0 border-r border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-4 transition-colors">
      <div className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? 'bg-brand-red text-white shadow-md shadow-brand-red/20 font-semibold'
                  : item.highlight
                  ? 'bg-brand-red/10 text-brand-red dark:bg-brand-red/20 hover:bg-brand-red hover:text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-hover'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-4 w-4 ${isActive ? 'text-white' : item.highlight ? 'text-brand-red' : 'text-gray-400 dark:text-dark-muted'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-white text-brand-red'
                      : 'bg-brand-red text-white'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg p-3 text-xs text-gray-500 dark:text-dark-muted">
        <p className="font-semibold text-gray-800 dark:text-gray-200 mb-1">⏰ Auto Email Scheduler</p>
        <p className="text-[11px] leading-relaxed">
          Notifications active for timezone <strong>Asia/Riyadh</strong>.
        </p>
      </div>
    </aside>
  );
};
