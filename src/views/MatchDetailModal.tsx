import React from 'react';
import {
  Trophy,
  Calendar,
  Clock,
  MapPin,
  Shield,
  CheckCircle2,
  X,
  Trash2,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../i18n';
import { Match, DesignTask, Club, Team, TaskStatus } from '../types';
import { store } from '../services/store';

interface MatchDetailModalProps {
  matchId: string | null;
  onClose: () => void;
  matches: Match[];
  tasks: DesignTask[];
  clubs: Club[];
  teams: Team[];
  onRefresh: () => void;
}

export const MatchDetailModal: React.FC<MatchDetailModalProps> = ({
  matchId,
  onClose,
  matches,
  tasks,
  clubs,
  teams,
  onRefresh,
}) => {
  const { t } = useTranslation();

  if (!matchId) return null;

  const match = matches.find((m) => m.id === matchId);
  if (!match) return null;

  const club = clubs.find((c) => c.id === match.club_id);
  const team = teams.find((t) => t.id === match.team_id);
  const matchTasks = tasks.filter((t) => t.match_id === match.id);

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    store.updateTaskStatus(taskId, newStatus);

    if (newStatus === 'completed' || newStatus === 'delivered') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    }

    onRefresh();
  };

  const handleDeleteMatch = () => {
    if (confirm('Are you sure you want to delete this match fixture and all linked design tasks?')) {
      store.deleteMatch(match.id);
      onRefresh();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-2xl overflow-hidden transition-all">
        {/* Match Header Hero */}
        <div className="relative bg-gradient-to-r from-gray-900 via-dark-card to-gray-900 p-6 text-white border-b border-gray-100 dark:border-dark-border">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 rtl:right-auto rtl:left-4"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={club?.logo_url || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=150&h=150&q=80'}
                alt={club?.name}
                className="h-16 w-16 rounded-2xl object-cover border-2 border-brand-red shadow-lg"
              />
              <div>
                <span className="inline-block rounded-full bg-brand-red/20 px-2.5 py-0.5 text-xs font-bold text-brand-red uppercase mb-1">
                  {match.competition}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {club?.name} ({team?.name})
                </h3>
                <p className="text-sm font-semibold text-gray-300">
                  vs <span className="text-white font-extrabold">{match.opponent}</span>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right rtl:text-left">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase">
                {match.home_away === 'home' ? t('match.home') : t('match.away')}
              </span>
            </div>
          </div>
        </div>

        {/* Match Meta Grid */}
        <div className="grid grid-cols-3 gap-3 p-5 bg-gray-50/50 dark:bg-dark-bg/50 border-b border-gray-100 dark:border-dark-border text-xs">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-brand-red" />
            <div>
              <span className="block text-gray-400 font-medium">{t('match.date')}</span>
              <span className="font-bold text-gray-900 dark:text-white">{match.match_date}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-brand-red" />
            <div>
              <span className="block text-gray-400 font-medium">{t('match.time')}</span>
              <span className="font-bold text-gray-900 dark:text-white">{match.match_time}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-red" />
            <div>
              <span className="block text-gray-400 font-medium">{t('match.stadium')}</span>
              <span className="font-bold text-gray-900 dark:text-white truncate">{match.stadium}</span>
            </div>
          </div>
        </div>

        {/* Design Tasks List */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand-red" />
              {t('match.designTasks')}
            </h4>
            <span className="text-xs text-gray-400">{matchTasks.length} required</span>
          </div>

          <div className="space-y-3">
            {matchTasks.map((tItem) => {
              const dueDateObj = new Date(tItem.due_at);
              const formattedDue = dueDateObj.toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={tItem.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50/50 dark:bg-dark-bg gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-gray-900 dark:text-white capitalize">
                        {tItem.task_type.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-gray-400">
                        • Due: <strong>{formattedDue}</strong>
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-dark-muted mt-0.5">
                      {tItem.task_type === 'match_design'
                        ? 'Primary fixture announcement graphic'
                        : 'Match Day countdown & starting XI graphic'}
                    </p>
                  </div>

                  {/* Status Dropdown */}
                  <select
                    value={tItem.status}
                    onChange={(e) => handleStatusChange(tItem.id, e.target.value as TaskStatus)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold border focus:outline-none transition-colors ${
                      tItem.status === 'completed' || tItem.status === 'delivered'
                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                        : tItem.status === 'in_progress'
                        ? 'bg-blue-500/10 text-blue-500 border-blue-500/30'
                        : 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                    }`}
                  >
                    <option value="not_started">{t('match.notStarted')}</option>
                    <option value="in_progress">{t('match.inProgress')}</option>
                    <option value="completed">{t('match.completed')}</option>
                    <option value="delivered">{t('match.delivered')}</option>
                  </select>
                </div>
              );
            })}
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-dark-border">
            <button
              onClick={handleDeleteMatch}
              className="flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:underline"
            >
              <Trash2 className="h-4 w-4" />
              Delete Match
            </button>

            <button
              onClick={onClose}
              className="rounded-xl bg-gray-900 dark:bg-white dark:text-gray-900 text-white px-5 py-2 text-xs font-bold hover:opacity-90"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
