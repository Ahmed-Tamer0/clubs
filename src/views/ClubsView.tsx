import React, { useState } from 'react';
import {
  ShieldAlert,
  Plus,
  Edit2,
  Trash2,
  Users,
  CheckCircle,
  XCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Tag,
  Clock,
} from 'lucide-react';
import { useTranslation } from '../i18n';
import { Club, Team, Match, DesignTask, ReminderRule } from '../types';
import { store } from '../services/store';

interface ClubsViewProps {
  clubs: Club[];
  teams: Team[];
  matches: Match[];
  tasks: DesignTask[];
  onRefresh: () => void;
}

export const ClubsView: React.FC<ClubsViewProps> = ({
  clubs,
  teams,
  matches,
  tasks,
  onRefresh,
}) => {
  const { t } = useTranslation();

  // Selected state for expanded club drawer
  const [expandedClubId, setExpandedClubId] = useState<string | null>(clubs[0]?.id || null);

  // Modal states
  const [isClubModalOpen, setIsClubModalOpen] = useState(false);
  const [editingClub, setEditingClub] = useState<Club | null>(null);
  const [clubName, setClubName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [aliasesInput, setAliasesInput] = useState('');

  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [targetClubId, setTargetClubId] = useState<string>('');
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [teamName, setTeamName] = useState('');
  const [categoryType, setCategoryType] = useState<'first_team' | 'youth' | 'custom'>('youth');
  const [customRules, setCustomRules] = useState<ReminderRule[]>([
    { id: 'r1', days_before: 2, task_type: 'match_design', task_label_en: 'Match Design', task_label_ar: 'تصميم المباراة' },
  ]);

  // Open Club Modal
  const openAddClub = () => {
    setEditingClub(null);
    setClubName('');
    setLogoUrl('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=200&h=200&q=80');
    setAliasesInput('');
    setIsClubModalOpen(true);
  };

  const openEditClub = (club: Club) => {
    setEditingClub(club);
    setClubName(club.name);
    setLogoUrl(club.logo_url);
    setAliasesInput(club.aliases ? club.aliases.join(', ') : '');
    setIsClubModalOpen(true);
  };

  const handleSaveClub = (e: React.FormEvent) => {
    e.preventDefault();
    const aliases = aliasesInput
      .split(',')
      .map((a) => a.trim())
      .filter((a) => a.length > 0);

    store.saveClub({
      id: editingClub?.id,
      name: clubName,
      logo_url: logoUrl,
      aliases: aliases.length > 0 ? aliases : [clubName],
      active: true,
    });

    setIsClubModalOpen(false);
    onRefresh();
  };

  const handleDeleteClub = (id: string) => {
    if (confirm(t('clubs.confirmDeleteClub'))) {
      store.deleteClub(id);
      onRefresh();
    }
  };

  // Open Team Modal
  const openAddTeam = (clubId: string) => {
    setTargetClubId(clubId);
    setEditingTeam(null);
    setTeamName('');
    setCategoryType('youth');
    setCustomRules([
      { id: `r-${Date.now()}`, days_before: 2, task_type: 'match_design', task_label_en: 'Match Design (2 days before)', task_label_ar: 'تصميم مباراة (قبل يومين)' },
    ]);
    setIsTeamModalOpen(true);
  };

  const openEditTeam = (team: Team) => {
    setTargetClubId(team.club_id);
    setEditingTeam(team);
    setTeamName(team.name);
    setCategoryType(team.category);
    setCustomRules(team.reminder_rules || []);
    setIsTeamModalOpen(true);
  };

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    store.saveTeam({
      id: editingTeam?.id,
      club_id: targetClubId,
      name: teamName,
      category: categoryType,
      reminder_rules: customRules,
      active: true,
    });

    setIsTeamModalOpen(false);
    onRefresh();
  };

  const handleDeleteTeam = (teamId: string) => {
    if (confirm('Delete this team category?')) {
      store.deleteTeam(teamId);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-brand-red" />
            {t('clubs.title')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-muted mt-1 max-w-2xl">
            {t('clubs.subtitle')}
          </p>
        </div>

        <button
          onClick={openAddClub}
          className="flex items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-brand-red/20 hover:bg-brand-darkRed active:scale-95 transition-all"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          {t('clubs.addClub')}
        </button>
      </div>

      {/* Clubs Cards Grid */}
      <div className="grid grid-cols-1 gap-6">
        {clubs.map((club) => {
          const clubTeams = teams.filter((t) => t.club_id === club.id);
          const clubMatches = matches.filter((m) => m.club_id === club.id);
          const clubTasks = tasks.filter((t) => t.club?.id === club.id && t.status !== 'completed' && t.status !== 'delivered');
          const isExpanded = expandedClubId === club.id;

          return (
            <div
              key={club.id}
              className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card overflow-hidden shadow-sm transition-all"
            >
              {/* Club Banner Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4 bg-gray-50/50 dark:bg-dark-card/50 border-b border-gray-100 dark:border-dark-border">
                <div className="flex items-center gap-4">
                  <img
                    src={club.logo_url}
                    alt={club.name}
                    className="h-14 w-14 rounded-2xl object-cover border-2 border-brand-red/30 shadow-md"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
                        {club.name}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          club.active
                            ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                            : 'bg-gray-500/10 text-gray-500'
                        }`}
                      >
                        {club.active ? t('common.active') : t('common.inactive')}
                      </span>
                    </div>

                    {/* Aliases Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      <Tag className="h-3 w-3 text-gray-400" />
                      {club.aliases && club.aliases.length > 0 ? (
                        club.aliases.map((alias, idx) => (
                          <span
                            key={idx}
                            className="rounded-md bg-gray-200 dark:bg-dark-border px-2 py-0.5 text-[10px] font-medium text-gray-700 dark:text-gray-300"
                          >
                            {alias}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] text-gray-400">No aliases set</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Metrics & Actions */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-6 text-center">
                    <div>
                      <span className="block text-xs font-semibold text-gray-400">{t('clubs.teamsCount')}</span>
                      <span className="text-base font-extrabold text-gray-900 dark:text-white">{clubTeams.length}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-gray-400">{t('clubs.upcomingCount')}</span>
                      <span className="text-base font-extrabold text-brand-red">{clubMatches.length}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-gray-400">{t('clubs.pendingCount')}</span>
                      <span className="text-base font-extrabold text-amber-500">{clubTasks.length}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-l border-gray-200 dark:border-dark-border pl-4 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-4">
                    <button
                      onClick={() => openEditClub(club)}
                      className="p-2 rounded-lg text-gray-500 dark:text-dark-muted hover:text-brand-red hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
                      title={t('clubs.editClub')}
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteClub(club.id)}
                      className="p-2 rounded-lg text-gray-500 dark:text-dark-muted hover:text-red-500 hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
                      title={t('clubs.deleteClub')}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setExpandedClubId(isExpanded ? null : club.id)}
                      className="p-2 rounded-lg text-gray-500 dark:text-dark-muted hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
                    >
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Collapsible Teams Section */}
              {isExpanded && (
                <div className="p-5 space-y-4 bg-white dark:bg-dark-card">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Users className="h-4 w-4 text-purple-500" />
                      Teams / Categories under {club.name}
                    </h4>

                    <button
                      onClick={() => openAddTeam(club.id)}
                      className="flex items-center gap-1.5 rounded-lg border border-brand-red/30 bg-brand-red/10 px-3 py-1.5 text-xs font-bold text-brand-red hover:bg-brand-red hover:text-white transition-all"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      {t('clubs.addTeam')}
                    </button>
                  </div>

                  {/* Teams Table */}
                  <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-dark-border">
                    <table className="w-full text-left rtl:text-right text-xs">
                      <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 dark:text-dark-muted uppercase font-semibold">
                        <tr>
                          <th className="p-3">{t('clubs.teamName')}</th>
                          <th className="p-3">{t('clubs.categoryType')}</th>
                          <th className="p-3">{t('clubs.reminderRules')}</th>
                          <th className="p-3">{t('clubs.activeStatus')}</th>
                          <th className="p-3 text-right rtl:text-left">{t('common.actions')}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                        {clubTeams.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="p-4 text-center text-gray-400">
                              No teams added yet. Click "+ Add Team" to configure First Team, U16, U17, U21.
                            </td>
                          </tr>
                        ) : (
                          clubTeams.map((team) => (
                            <tr key={team.id} className="hover:bg-gray-50/50 dark:hover:bg-dark-hover/50 transition-colors">
                              <td className="p-3 font-bold text-gray-900 dark:text-white">
                                {team.name}
                              </td>
                              <td className="p-3">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                    team.category === 'first_team'
                                      ? 'bg-brand-red/10 text-brand-red dark:bg-brand-red/20'
                                      : 'bg-purple-500/10 text-purple-500'
                                  }`}
                                >
                                  {team.category === 'first_team' ? t('clubs.firstTeam') : t('clubs.youthTeam')}
                                </span>
                              </td>
                              <td className="p-3 space-y-1">
                                {team.reminder_rules?.map((rule, idx) => (
                                  <div key={idx} className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                                    <Clock className="h-3 w-3 text-brand-red" />
                                    <span>
                                      <strong>{rule.task_type.replace('_', ' ').toUpperCase()}</strong> — Due {rule.days_before} {t('clubs.daysBefore')}
                                    </span>
                                  </div>
                                ))}
                              </td>
                              <td className="p-3">
                                <span className="flex items-center gap-1 text-emerald-500 font-semibold">
                                  <CheckCircle className="h-3.5 w-3.5" />
                                  Active
                                </span>
                              </td>
                              <td className="p-3 text-right rtl:text-left space-x-2 rtl:space-x-reverse">
                                <button
                                  onClick={() => openEditTeam(team)}
                                  className="text-gray-400 hover:text-brand-red p-1"
                                >
                                  <Edit2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteTeam(team.id)}
                                  className="text-gray-400 hover:text-red-500 p-1"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add / Edit Club Modal */}
      {isClubModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {editingClub ? t('clubs.editClub') : t('clubs.addClub')}
            </h3>

            <form onSubmit={handleSaveClub} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t('clubs.clubName')} *
                </label>
                <input
                  type="text"
                  required
                  value={clubName}
                  onChange={(e) => setClubName(e.target.value)}
                  placeholder="e.g. Al Qous, Al Okhdood, Al Ain"
                  className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-3.5 py-2 text-sm text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t('clubs.aliases')}
                </label>
                <input
                  type="text"
                  value={aliasesInput}
                  onChange={(e) => setAliasesInput(e.target.value)}
                  placeholder={t('clubs.aliasesHint')}
                  className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-3.5 py-2 text-sm text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
                />
                <p className="text-[11px] text-gray-400 mt-1">
                  Used by smart matcher to detect club names in fixture files.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t('clubs.logoUrl')}
                </label>
                <input
                  type="text"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-3.5 py-2 text-sm text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsClubModalOpen(false)}
                  className="rounded-xl border border-gray-200 dark:border-dark-border px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-hover"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-brand-red px-5 py-2 text-xs font-bold text-white shadow-md shadow-brand-red/20 hover:bg-brand-darkRed"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Team Modal */}
      {isTeamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {editingTeam ? t('clubs.editTeam') : t('clubs.addTeam')}
            </h3>

            <form onSubmit={handleSaveTeam} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t('clubs.teamName')} *
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g. First Team, U16, U17, U19, U21"
                  className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-3.5 py-2 text-sm text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t('clubs.categoryType')}
                </label>
                <select
                  value={categoryType}
                  onChange={(e) => {
                    const cat = e.target.value as any;
                    setCategoryType(cat);
                    if (cat === 'first_team') {
                      setCustomRules([
                        { id: 'r1', days_before: 5, task_type: 'match_design', task_label_en: 'Match Design (5 days before)', task_label_ar: 'تصميم المباراة (قبل 5 أيام)' },
                        { id: 'r2', days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design (2 days before)', task_label_ar: 'تصميم يوم المباراة (قبل يومين)' },
                      ]);
                    } else {
                      setCustomRules([
                        { id: 'r3', days_before: 2, task_type: 'match_design', task_label_en: 'Youth Match Design (2 days before)', task_label_ar: 'تصميم الفئات (قبل يومين)' },
                      ]);
                    }
                  }}
                  className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-3.5 py-2 text-sm text-gray-900 dark:text-white focus:border-brand-red focus:outline-none"
                >
                  <option value="first_team">{t('clubs.firstTeam')} (Reminders: 5 days & 2 days before)</option>
                  <option value="youth">{t('clubs.youthTeam')} (Reminder: 2 days before)</option>
                  <option value="custom">Custom Category</option>
                </select>
              </div>

              {/* Rules List */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {t('clubs.reminderRules')}
                </label>

                {customRules.map((rule, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-gray-50 dark:bg-dark-bg p-2.5 rounded-xl border border-gray-200 dark:border-dark-border">
                    <input
                      type="number"
                      min={1}
                      max={15}
                      value={rule.days_before}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10) || 1;
                        const copy = [...customRules];
                        copy[idx].days_before = val;
                        setCustomRules(copy);
                      }}
                      className="w-16 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card px-2 py-1 text-xs text-center font-bold text-brand-red"
                    />
                    <span className="text-xs text-gray-500">{t('clubs.daysBefore')}</span>
                    <select
                      value={rule.task_type}
                      onChange={(e) => {
                        const copy = [...customRules];
                        copy[idx].task_type = e.target.value;
                        setCustomRules(copy);
                      }}
                      className="rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card px-2 py-1 text-xs text-gray-900 dark:text-white"
                    >
                      <option value="match_design">Match Design</option>
                      <option value="match_day_design">Match Day Design</option>
                    </select>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsTeamModalOpen(false)}
                  className="rounded-xl border border-gray-200 dark:border-dark-border px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-hover"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-brand-red px-5 py-2 text-xs font-bold text-white shadow-md shadow-brand-red/20 hover:bg-brand-darkRed"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
