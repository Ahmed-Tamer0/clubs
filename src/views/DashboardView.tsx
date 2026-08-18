import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Shield,
  Layers,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { useTranslation } from '../i18n';
import { Club, Team, Match, DesignTask } from '../types';

interface DashboardViewProps {
  clubs: Club[];
  teams: Team[];
  matches: Match[];
  tasks: DesignTask[];
  onOpenMatch: (matchId: string) => void;
  onOpenImport: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  clubs,
  teams,
  matches,
  tasks,
  onOpenMatch,
  onOpenImport,
}) => {
  const { t } = useTranslation();

  // Metrics computation
  const upcomingMatches = matches.filter((m) => new Date(m.match_date) >= new Date());
  const pendingTasks = tasks.filter((t) => t.status === 'not_started');
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress');
  const completedTasks = tasks.filter((t) => t.status === 'completed' || t.status === 'delivered');

  // Next deadline countdown
  const nextTask = [...tasks]
    .filter((t) => t.status !== 'completed' && t.status !== 'delivered')
    .sort((a, b) => new Date(a.due_at).getTime() - new Date(b.due_at).getTime())[0];

  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; mins: number; secs: number }>({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });

  useEffect(() => {
    if (!nextTask) return;
    const interval = setInterval(() => {
      const diff = new Date(nextTask.due_at).getTime() - new Date().getTime();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, mins, secs });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [nextTask]);

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-900 via-dark-card to-gray-900 border border-gray-200 dark:border-dark-border p-6 shadow-xl text-white">
        <div className="absolute right-0 top-0 -mt-8 -mr-8 h-48 w-48 rounded-full bg-brand-red/10 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-red/20 px-3 py-1 text-xs font-semibold text-brand-red mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>MatchFlow Sports Design Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('dashboard.title')}
            </h2>
            <p className="text-sm text-gray-400 mt-1 max-w-xl">
              {t('dashboard.subtitle')}
            </p>
          </div>

          <button
            onClick={onOpenImport}
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-red/30 hover:bg-brand-darkRed active:scale-95 transition-all"
          >
            <span>+</span> {t('nav.importFixtures')}
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Stat 1 */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-4 transition-all hover:border-brand-red/40 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium">{t('dashboard.upcomingMatches')}</span>
            <Calendar className="h-4 w-4 text-brand-red" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-gray-900 dark:text-white">
            {upcomingMatches.length}
          </p>
        </div>

        {/* Stat 2 */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-4 transition-all hover:border-brand-red/40 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium">{t('dashboard.pendingDesigns')}</span>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-amber-500">
            {pendingTasks.length}
          </p>
        </div>

        {/* Stat 3 */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-4 transition-all hover:border-brand-red/40 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium">{t('dashboard.inProgress')}</span>
            <Clock className="h-4 w-4 text-blue-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-blue-500">
            {inProgressTasks.length}
          </p>
        </div>

        {/* Stat 4 */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-4 transition-all hover:border-brand-red/40 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium">{t('dashboard.completedDesigns')}</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-emerald-500">
            {completedTasks.length}
          </p>
        </div>

        {/* Stat 5 */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-4 transition-all hover:border-brand-red/40 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium">{t('dashboard.managedClubs')}</span>
            <Shield className="h-4 w-4 text-brand-red" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-gray-900 dark:text-white">
            {clubs.length}
          </p>
        </div>

        {/* Stat 6 */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-4 transition-all hover:border-brand-red/40 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium">{t('dashboard.managedTeams')}</span>
            <Layers className="h-4 w-4 text-purple-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-purple-500">
            {teams.length}
          </p>
        </div>
      </div>

      {/* Countdown Card for Next Deadline */}
      {nextTask && (
        <div className="rounded-2xl border border-brand-red/30 bg-gradient-to-r from-brand-red/10 via-dark-card to-dark-card p-5 dark:border-brand-red/40 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white shadow-md shadow-brand-red/30">
                <Clock className="h-6 w-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-semibold text-brand-red uppercase tracking-wider">
                  {t('dashboard.nextDeadline')}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                  {nextTask.club?.name} ({nextTask.team?.name}) vs {nextTask.match?.opponent}
                </h3>
                <p className="text-xs text-gray-500 dark:text-dark-muted">
                  Task: <span className="font-semibold text-gray-700 dark:text-gray-300 uppercase">{nextTask.task_type.replace('_', ' ')}</span>
                </p>
              </div>
            </div>

            {/* Countdown timer numbers */}
            <div className="flex items-center gap-2 text-center">
              <div className="rounded-xl bg-white dark:bg-dark-bg border border-gray-200 dark:border-dark-border px-3 py-1.5 min-w-[54px]">
                <span className="text-lg font-extrabold text-brand-red">{timeLeft.days}</span>
                <span className="block text-[10px] text-gray-400 uppercase">Days</span>
              </div>
              <span className="text-xl font-bold text-gray-400">:</span>
              <div className="rounded-xl bg-white dark:bg-dark-bg border border-gray-200 dark:border-dark-border px-3 py-1.5 min-w-[54px]">
                <span className="text-lg font-extrabold text-gray-900 dark:text-white">{timeLeft.hours}</span>
                <span className="block text-[10px] text-gray-400 uppercase">Hrs</span>
              </div>
              <span className="text-xl font-bold text-gray-400">:</span>
              <div className="rounded-xl bg-white dark:bg-dark-bg border border-gray-200 dark:border-dark-border px-3 py-1.5 min-w-[54px]">
                <span className="text-lg font-extrabold text-gray-900 dark:text-white">{timeLeft.mins}</span>
                <span className="block text-[10px] text-gray-400 uppercase">Min</span>
              </div>
              <span className="text-xl font-bold text-gray-400">:</span>
              <div className="rounded-xl bg-white dark:bg-dark-bg border border-gray-200 dark:border-dark-border px-3 py-1.5 min-w-[54px]">
                <span className="text-lg font-extrabold text-gray-900 dark:text-white">{timeLeft.secs}</span>
                <span className="block text-[10px] text-gray-400 uppercase">Sec</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid: Upcoming Matches & Urgent Design Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Matches Card */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-dark-border pb-3">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Trophy className="h-4 w-4 text-brand-red" />
              {t('dashboard.upcomingMatches')}
            </h3>
            <span className="text-xs text-gray-400">{upcomingMatches.length} total</span>
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {upcomingMatches.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-400">
                {t('dashboard.noUpcomingMatches')}
              </div>
            ) : (
              upcomingMatches.map((m) => {
                const club = clubs.find((c) => c.id === m.club_id);
                const team = teams.find((t) => t.id === m.team_id);
                const matchTasks = tasks.filter((t) => t.match_id === m.id);
                const isAllDone = matchTasks.every((t) => t.status === 'completed' || t.status === 'delivered');

                return (
                  <div
                    key={m.id}
                    onClick={() => onOpenMatch(m.id)}
                    className="flex items-center justify-between rounded-xl border border-gray-100 dark:border-dark-border bg-gray-50/50 dark:bg-dark-bg p-3.5 hover:border-brand-red/40 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={club?.logo_url || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=100&h=100&q=80'}
                        alt={club?.name}
                        className="h-10 w-10 rounded-xl object-cover border border-gray-200 dark:border-dark-border"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-gray-900 dark:text-white group-hover:text-brand-red transition-colors">
                            {club?.name} ({team?.name})
                          </span>
                          <span className="text-xs font-semibold text-gray-400">vs</span>
                          <span className="font-bold text-sm text-gray-700 dark:text-gray-300">
                            {m.opponent}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-dark-muted mt-0.5">
                          📅 {m.match_date} @ {m.match_time} • 🏟️ {m.stadium}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          isAllDone
                            ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                        }`}
                      >
                        {isAllDone ? 'Ready' : 'Designs Pending'}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-brand-red transition-colors" />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Urgent Design Tasks Card */}
        <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-dark-border pb-3">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-500" />
              {t('dashboard.urgentTasks')}
            </h3>
            <span className="text-xs text-gray-400">{pendingTasks.length + inProgressTasks.length} pending</span>
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {tasks.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-400">
                No design tasks available.
              </div>
            ) : (
              tasks.slice(0, 5).map((t) => {
                const isCompleted = t.status === 'completed' || t.status === 'delivered';
                const dueDateFormatted = new Date(t.due_at).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={t.id}
                    onClick={() => t.match && onOpenMatch(t.match.id)}
                    className="flex items-center justify-between rounded-xl border border-gray-100 dark:border-dark-border bg-gray-50/50 dark:bg-dark-bg p-3.5 hover:border-brand-red/40 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs uppercase px-2 py-0.5 rounded bg-brand-red/10 text-brand-red dark:bg-brand-red/20">
                          {t.task_type.replace('_', ' ')}
                        </span>
                        <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                          {t.club?.name} ({t.team?.name})
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-dark-muted">
                        vs <span className="font-semibold text-gray-700 dark:text-gray-300">{t.match?.opponent}</span> • Due: {dueDateFormatted}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        isCompleted
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : t.status === 'in_progress'
                          ? 'bg-blue-500/10 text-blue-500'
                          : 'bg-amber-500/10 text-amber-500'
                      }`}
                    >
                      {t.status.replace('_', ' ').toUpperCase()}
                    </span>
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
