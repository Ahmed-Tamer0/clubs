import React, { useState } from 'react';
import {
  CheckSquare,
  Clock,
  CheckCircle,
  Filter,
  Search,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../i18n';
import { DesignTask, Club, TaskStatus } from '../types';
import { store } from '../services/store';

interface TasksViewProps {
  tasks: DesignTask[];
  clubs: Club[];
  onOpenMatch: (matchId: string) => void;
  onRefresh: () => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  clubs,
  onOpenMatch,
  onRefresh,
}) => {
  const { t } = useTranslation();

  const [activeFilter, setActiveFilter] = useState<'all' | TaskStatus>('all');
  const [selectedClubId, setSelectedClubId] = useState<string>('all');

  const filteredTasks = tasks.filter((t) => {
    if (activeFilter !== 'all' && t.status !== activeFilter) return false;
    if (selectedClubId !== 'all' && t.club?.id !== selectedClubId) return false;
    return true;
  });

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

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-brand-red" />
            {t('tasks.title')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-muted mt-1">
            {t('tasks.subtitle')}
          </p>
        </div>

        {/* Club Filter Selector */}
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <select
            value={selectedClubId}
            onChange={(e) => setSelectedClubId(e.target.value)}
            className="rounded-xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card px-3.5 py-2 text-xs font-bold text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
          >
            <option value="all">All Managed Clubs</option>
            {clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 dark:border-dark-border pb-3">
        {[
          { id: 'all', label: t('tasks.all'), count: tasks.length },
          { id: 'not_started', label: t('tasks.notStartedFilter'), count: tasks.filter((t) => t.status === 'not_started').length },
          { id: 'in_progress', label: t('tasks.inProgressFilter'), count: tasks.filter((t) => t.status === 'in_progress').length },
          { id: 'completed', label: t('tasks.completedFilter'), count: tasks.filter((t) => t.status === 'completed').length },
          { id: 'delivered', label: t('tasks.deliveredFilter'), count: tasks.filter((t) => t.status === 'delivered').length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeFilter === tab.id
                ? 'bg-brand-red text-white shadow-md shadow-brand-red/20'
                : 'bg-white dark:bg-dark-card text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-hover'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                activeFilter === tab.id ? 'bg-white text-brand-red' : 'bg-gray-200 dark:bg-dark-border text-gray-700 dark:text-gray-300'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tasks Table */}
      <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 dark:text-dark-muted font-bold uppercase">
              <tr>
                <th className="p-4">Design Task</th>
                <th className="p-4">Club & Team</th>
                <th className="p-4">{t('match.opponent')}</th>
                <th className="p-4">{t('match.date')}</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">{t('match.status')}</th>
                <th className="p-4 text-right rtl:text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400">
                    No design tasks found matching this filter.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((tItem) => {
                  const dueDateObj = new Date(tItem.due_at);
                  const formattedDue = dueDateObj.toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr
                      key={tItem.id}
                      className="hover:bg-gray-50/50 dark:hover:bg-dark-hover/50 transition-colors"
                    >
                      <td className="p-4 font-bold text-gray-900 dark:text-white uppercase">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-brand-red/10 text-brand-red font-extrabold text-[11px]">
                          {tItem.task_type.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-gray-900 dark:text-white">
                        <div className="flex items-center gap-2">
                          <img
                            src={tItem.club?.logo_url || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=50&h=50&q=80'}
                            alt={tItem.club?.name}
                            className="h-6 w-6 rounded-md object-cover"
                          />
                          <span>
                            {tItem.club?.name} ({tItem.team?.name})
                          </span>
                        </div>
                      </td>
                      <td className="p-4 font-bold text-gray-700 dark:text-gray-300">
                        vs {tItem.match?.opponent}
                      </td>
                      <td className="p-4 text-gray-500 dark:text-dark-muted">
                        {tItem.match?.match_date} @ {tItem.match?.match_time}
                      </td>
                      <td className="p-4 font-bold text-amber-500">
                        ⏰ {formattedDue}
                      </td>
                      <td className="p-4">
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
                      </td>
                      <td className="p-4 text-right rtl:text-left">
                        <button
                          onClick={() => tItem.match && onOpenMatch(tItem.match.id)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-red hover:underline"
                        >
                          <span>Match Info</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
