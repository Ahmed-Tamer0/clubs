import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../i18n';
import { Match, DesignTask } from '../types';

interface CalendarViewProps {
  matches: Match[];
  tasks: DesignTask[];
  onOpenMatch: (matchId: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  matches,
  tasks,
  onOpenMatch,
}) => {
  const { t } = useTranslation();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // August 2026

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  // Month day grid calculations
  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blankDays = Array.from({ length: firstDayIndex }, (_, i) => i);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Get items for a given day (1..31)
  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    // Match events
    const dayMatches = matches.filter((m) => m.match_date === dateStr);

    // Task due events
    const dayTasks = tasks.filter((tItem) => {
      const dueStr = tItem.due_at.split('T')[0];
      return dueStr === dateStr;
    });

    return { matches: dayMatches, tasks: dayTasks };
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <CalendarIcon className="h-6 w-6 text-brand-red" />
            {t('calendar.title')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-muted mt-1">
            {t('calendar.subtitle')}
          </p>
        </div>

        {/* Legend Pills */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="flex items-center gap-1.5 rounded-full bg-brand-red/10 text-brand-red px-3 py-1 border border-brand-red/20">
            <span className="h-2 w-2 rounded-full bg-brand-red" />
            {t('calendar.legendMatch')}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-amber-500/10 text-amber-500 px-3 py-1 border border-amber-500/20">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            {t('calendar.legendDesignDue')}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-purple-500/10 text-purple-500 px-3 py-1 border border-purple-500/20">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            {t('calendar.legendMatchDayDue')}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-500 px-3 py-1 border border-emerald-500/20">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {t('calendar.legendCompleted')}
          </span>
        </div>
      </div>

      {/* Calendar Month Navigation Card */}
      <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
            {monthName}
          </h3>

          <div className="flex items-center gap-2">
            <button
              onClick={prevMonth}
              className="p-2 rounded-xl border border-gray-200 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <button
              onClick={nextMonth}
              className="p-2 rounded-xl border border-gray-200 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-hover"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-extrabold text-gray-400 uppercase">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        {/* Grid Cells */}
        <div className="grid grid-cols-7 gap-2">
          {blankDays.map((_, i) => (
            <div key={`blank-${i}`} className="h-28 rounded-xl bg-gray-50/40 dark:bg-dark-bg/20" />
          ))}

          {daysArray.map((day) => {
            const { matches: dayMatches, tasks: dayTasks } = getEventsForDay(day);

            return (
              <div
                key={day}
                className="h-28 rounded-xl border border-gray-100 dark:border-dark-border bg-gray-50/50 dark:bg-dark-bg p-2 overflow-y-auto space-y-1 hover:border-brand-red/40 transition-colors"
              >
                <span className="block text-right rtl:text-left text-xs font-bold text-gray-700 dark:text-gray-300">
                  {day}
                </span>

                {/* Match badges */}
                {dayMatches.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => onOpenMatch(m.id)}
                    className="p-1 rounded bg-brand-red text-white text-[10px] font-bold truncate cursor-pointer shadow-sm hover:opacity-90 flex items-center gap-1"
                    title={`${m.opponent} (${m.stadium})`}
                  >
                    <span>⚽</span>
                    <span className="truncate">vs {m.opponent}</span>
                  </div>
                ))}

                {/* Task due badges */}
                {dayTasks.map((tItem) => {
                  const isDone = tItem.status === 'completed' || tItem.status === 'delivered';
                  const isMatchDay = tItem.task_type === 'match_day_design';

                  return (
                    <div
                      key={tItem.id}
                      onClick={() => tItem.match && onOpenMatch(tItem.match.id)}
                      className={`p-1 rounded text-[10px] font-bold truncate cursor-pointer shadow-sm transition-opacity hover:opacity-90 ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : isMatchDay
                          ? 'bg-purple-600 text-white'
                          : 'bg-amber-500 text-white'
                      }`}
                      title={`Task: ${tItem.task_type} for ${tItem.club?.name}`}
                    >
                      <span>{isDone ? '✅' : isMatchDay ? '📸' : '🎨'}</span>
                      <span className="truncate ml-1">
                        {tItem.club?.name} ({tItem.task_type === 'match_design' ? 'Match' : 'Match Day'})
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
