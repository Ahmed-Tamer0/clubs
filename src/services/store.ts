import { Club, Team, Match, DesignTask, NotificationSettings, NotificationLog, ImportRecord, ExtractedMatch, ReminderRule, TaskStatus } from '../types';

const INITIAL_CLUBS: Club[] = [
  {
    id: 'club-okhdoood',
    name: 'Al Okhdood',
    logo_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=200&h=200&q=80',
    aliases: ['Al-Okhdood', 'Al Okhdoud', 'الأخدود', 'Okhdood FC'],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },
  {
    id: 'club-ain',
    name: 'Al Ain',
    logo_url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=200&h=200&q=80',
    aliases: ['Al-Ain', 'العين', 'Ain FC'],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },
  {
    id: 'club-rayyan',
    name: 'Al Rayyan',
    logo_url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=200&h=200&q=80',
    aliases: ['Al-Rayyan', 'الريان', 'Rayyan SC'],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },
];

const INITIAL_TEAMS: Team[] = [
  // Al Okhdood Teams
  {
    id: 'team-okh-first',
    club_id: 'club-okhdoood',
    name: 'First Team',
    category: 'first_team',
    reminder_rules: [
      { id: 'rule-1', days_before: 5, task_type: 'match_design', task_label_en: 'Match Design (5 days before)', task_label_ar: 'تصميم المباراة (قبل 5 أيام)' },
      { id: 'rule-2', days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design (2 days before)', task_label_ar: 'تصميم يوم المباراة (قبل يومين)' },
    ],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },
  {
    id: 'team-okh-u16',
    club_id: 'club-okhdoood',
    name: 'U16',
    category: 'youth',
    reminder_rules: [
      { id: 'rule-3', days_before: 2, task_type: 'match_design', task_label_en: 'Youth Match Design (2 days before)', task_label_ar: 'تصميم مباراة الفئات (قبل يومين)' },
    ],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },
  {
    id: 'team-okh-u17',
    club_id: 'club-okhdoood',
    name: 'U17',
    category: 'youth',
    reminder_rules: [
      { id: 'rule-4', days_before: 2, task_type: 'match_design', task_label_en: 'Youth Match Design (2 days before)', task_label_ar: 'تصميم مباراة الفئات (قبل يومين)' },
    ],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },
  {
    id: 'team-okh-u21',
    club_id: 'club-okhdoood',
    name: 'U21',
    category: 'youth',
    reminder_rules: [
      { id: 'rule-5', days_before: 2, task_type: 'match_design', task_label_en: 'Youth Match Design (2 days before)', task_label_ar: 'تصميم مباراة الفئات (قبل يومين)' },
    ],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },

  // Al Ain Teams
  {
    id: 'team-ain-first',
    club_id: 'club-ain',
    name: 'First Team',
    category: 'first_team',
    reminder_rules: [
      { id: 'rule-6', days_before: 5, task_type: 'match_design', task_label_en: 'Match Design (5 days before)', task_label_ar: 'تصميم المباراة (قبل 5 أيام)' },
      { id: 'rule-7', days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design (2 days before)', task_label_ar: 'تصميم يوم المباراة (قبل يومين)' },
    ],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },

  // Al Rayyan Teams
  {
    id: 'team-ray-first',
    club_id: 'club-rayyan',
    name: 'First Team',
    category: 'first_team',
    reminder_rules: [
      { id: 'rule-8', days_before: 5, task_type: 'match_design', task_label_en: 'Match Design (5 days before)', task_label_ar: 'تصميم المباراة (قبل 5 أيام)' },
      { id: 'rule-9', days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design (2 days before)', task_label_ar: 'تصميم يوم المباراة (قبل يومين)' },
    ],
    active: true,
    created_at: new Date('2026-01-01').toISOString(),
  },
];

const INITIAL_MATCHES: Match[] = [
  {
    id: 'match-1',
    team_id: 'team-okh-first',
    club_id: 'club-okhdoood',
    opponent: 'Al Hilal',
    match_date: '2026-08-25',
    match_time: '20:00',
    stadium: 'Kingdom Arena',
    competition: 'Saudi Pro League',
    home_away: 'home',
    source_file: 'August_Fixtures_SPL.pdf',
    created_at: new Date('2026-08-01').toISOString(),
  },
  {
    id: 'match-2',
    team_id: 'team-okh-first',
    club_id: 'club-okhdoood',
    opponent: 'Al Nassr',
    match_date: '2026-09-02',
    match_time: '21:00',
    stadium: 'Prince Hathloul bin Abdul Aziz Sports City',
    competition: 'Saudi Pro League',
    home_away: 'home',
    source_file: 'August_Fixtures_SPL.pdf',
    created_at: new Date('2026-08-01').toISOString(),
  },
  {
    id: 'match-3',
    team_id: 'team-okh-u21',
    club_id: 'club-okhdoood',
    opponent: 'Al Shabab U21',
    match_date: '2026-08-28',
    match_time: '18:30',
    stadium: 'Al Okhdood Club Stadium',
    competition: 'U21 Elite League',
    home_away: 'away',
    source_file: 'Youth_League_Fixtures.xlsx',
    created_at: new Date('2026-08-05').toISOString(),
  },
  {
    id: 'match-4',
    team_id: 'team-ain-first',
    club_id: 'club-ain',
    opponent: 'Al Ittihad',
    match_date: '2026-08-29',
    match_time: '19:45',
    stadium: 'King Saud Sport City Stadium',
    competition: 'Saudi First Division',
    home_away: 'home',
    source_file: 'Div1_Calendar.docx',
    created_at: new Date('2026-08-10').toISOString(),
  },
];

const INITIAL_TASKS: DesignTask[] = [
  {
    id: 'task-1',
    match_id: 'match-1',
    task_type: 'match_design',
    due_at: new Date('2026-08-20T20:00:00.000Z').toISOString(), // 5 days before 2026-08-25
    status: 'in_progress',
    created_at: new Date('2026-08-01').toISOString(),
  },
  {
    id: 'task-2',
    match_id: 'match-1',
    task_type: 'match_day_design',
    due_at: new Date('2026-08-23T20:00:00.000Z').toISOString(), // 2 days before 2026-08-25
    status: 'not_started',
    created_at: new Date('2026-08-01').toISOString(),
  },
  {
    id: 'task-3',
    match_id: 'match-2',
    task_type: 'match_design',
    due_at: new Date('2026-08-28T21:00:00.000Z').toISOString(),
    status: 'not_started',
    created_at: new Date('2026-08-01').toISOString(),
  },
  {
    id: 'task-4',
    match_id: 'match-3',
    task_type: 'match_design',
    due_at: new Date('2026-08-26T18:30:00.000Z').toISOString(),
    status: 'not_started',
    created_at: new Date('2026-08-05').toISOString(),
  },
  {
    id: 'task-5',
    match_id: 'match-4',
    task_type: 'match_design',
    due_at: new Date('2026-08-24T19:45:00.000Z').toISOString(),
    status: 'completed',
    completed_at: new Date('2026-08-16T14:00:00Z').toISOString(),
    created_at: new Date('2026-08-10').toISOString(),
  },
];

const INITIAL_SETTINGS: NotificationSettings = {
  id: 'setting-1',
  user_id: 'user-default',
  email: 'designer@example.com',
  enabled: true,
  timezone: 'Asia/Riyadh',
  first_team_rules: [
    { id: 'r1', days_before: 5, task_type: 'match_design', task_label_en: 'Match Design (5 days before)', task_label_ar: 'تصميم المباراة (قبل 5 أيام)' },
    { id: 'r2', days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design (2 days before)', task_label_ar: 'تصميم يوم المباراة (قبل يومين)' },
  ],
  youth_rules: [
    { id: 'r3', days_before: 2, task_type: 'match_design', task_label_en: 'Youth Match Design (2 days before)', task_label_ar: 'تصميم مباراة الفئات (قبل يومين)' },
  ],
};

const INITIAL_IMPORTS: ImportRecord[] = [
  {
    id: 'imp-1',
    user_id: 'user-default',
    file_name: 'Saudi Fixtures August.pdf',
    file_type: 'pdf',
    status: 'completed',
    detected_matches: 12,
    imported_matches: 9,
    skipped_matches: 3,
    created_at: new Date('2026-08-01T10:30:00Z').toISOString(),
  },
  {
    id: 'imp-2',
    user_id: 'user-default',
    file_name: 'Youth_League_Schedule.xlsx',
    file_type: 'xlsx',
    status: 'completed',
    detected_matches: 5,
    imported_matches: 5,
    skipped_matches: 0,
    created_at: new Date('2026-08-05T14:15:00Z').toISOString(),
  },
];

const INITIAL_NOTIFICATIONS: NotificationLog[] = [
  {
    id: 'notif-1',
    user_id: 'user-default',
    match_id: 'match-1',
    task_id: 'task-1',
    notification_type: 'match_design',
    scheduled_for: new Date('2026-08-20T20:00:00Z').toISOString(),
    status: 'pending',
    club_name: 'Al Okhdood',
    team_name: 'First Team',
    opponent: 'Al Hilal',
  },
  {
    id: 'notif-2',
    user_id: 'user-default',
    match_id: 'match-1',
    task_id: 'task-2',
    notification_type: 'match_day_design',
    scheduled_for: new Date('2026-08-23T20:00:00Z').toISOString(),
    status: 'pending',
    club_name: 'Al Okhdood',
    team_name: 'First Team',
    opponent: 'Al Hilal',
  },
];

// Helper to interact with persistent localStorage
class MatchFlowStore {
  private getStorage<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(`matchflow_${key}`);
      return data ? JSON.parse(data) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  private setStorage<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`matchflow_${key}`, JSON.stringify(value));
    } catch (e) {
      console.error('Failed to write to localStorage', e);
    }
  }

  constructor() {
    this.initSeedData();
  }

  public initSeedData(): void {
    if (!localStorage.getItem('matchflow_initialized_v2')) {
      this.setStorage('clubs', INITIAL_CLUBS);
      this.setStorage('teams', INITIAL_TEAMS);
      this.setStorage('matches', INITIAL_MATCHES);
      this.setStorage('tasks', INITIAL_TASKS);
      this.setStorage('settings', INITIAL_SETTINGS);
      this.setStorage('imports', INITIAL_IMPORTS);
      this.setStorage('notifications', INITIAL_NOTIFICATIONS);
      localStorage.setItem('matchflow_initialized_v2', 'true');
    }
  }

  // --- CLUBS ---
  public getClubs(): Club[] {
    return this.getStorage<Club[]>('clubs', INITIAL_CLUBS);
  }

  public saveClub(club: Partial<Club> & { name: string }): Club {
    const clubs = this.getClubs();
    if (club.id) {
      const updated = clubs.map((c) => (c.id === club.id ? { ...c, ...club } : c));
      this.setStorage('clubs', updated);
      return updated.find((c) => c.id === club.id)!;
    } else {
      const newClub: Club = {
        id: `club-${Date.now()}`,
        name: club.name,
        logo_url: club.logo_url || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=200&h=200&q=80',
        aliases: club.aliases || [club.name],
        active: club.active ?? true,
        created_at: new Date().toISOString(),
      };
      this.setStorage('clubs', [...clubs, newClub]);

      // Create default First Team for newly added club
      this.saveTeam({
        club_id: newClub.id,
        name: 'First Team',
        category: 'first_team',
        active: true,
        reminder_rules: [
          { id: `r-${Date.now()}-1`, days_before: 5, task_type: 'match_design', task_label_en: 'Match Design (5 days before)', task_label_ar: 'تصميم المباراة (قبل 5 أيام)' },
          { id: `r-${Date.now()}-2`, days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design (2 days before)', task_label_ar: 'تصميم يوم المباراة (قبل يومين)' },
        ],
      });

      return newClub;
    }
  }

  public deleteClub(id: string): void {
    const clubs = this.getClubs().filter((c) => c.id !== id);
    const teams = this.getTeams().filter((t) => t.club_id !== id);
    this.setStorage('clubs', clubs);
    this.setStorage('teams', teams);
  }

  // --- TEAMS ---
  public getTeams(): Team[] {
    return this.getStorage<Team[]>('teams', INITIAL_TEAMS);
  }

  public getTeamsByClub(clubId: string): Team[] {
    return this.getTeams().filter((t) => t.club_id === clubId);
  }

  public saveTeam(team: Partial<Team> & { club_id: string; name: string }): Team {
    const teams = this.getTeams();
    if (team.id) {
      const updated = teams.map((t) => (t.id === team.id ? { ...t, ...team } : t));
      this.setStorage('teams', updated);
      return updated.find((t) => t.id === team.id)!;
    } else {
      const isYouth = team.category === 'youth' || (team.name !== 'First Team' && !team.category);
      const defaultRules: ReminderRule[] = isYouth
        ? [{ id: `r-${Date.now()}`, days_before: 2, task_type: 'match_design', task_label_en: 'Youth Match Design (2 days before)', task_label_ar: 'تصميم مباراة الفئات (قبل يومين)' }]
        : [
            { id: `r-${Date.now()}-1`, days_before: 5, task_type: 'match_design', task_label_en: 'Match Design (5 days before)', task_label_ar: 'تصميم المباراة (قبل 5 أيام)' },
            { id: `r-${Date.now()}-2`, days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design (2 days before)', task_label_ar: 'تصميم يوم المباراة (قبل يومين)' },
          ];

      const newTeam: Team = {
        id: `team-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        club_id: team.club_id,
        name: team.name,
        category: team.category || (isYouth ? 'youth' : 'first_team'),
        reminder_rules: team.reminder_rules || defaultRules,
        active: team.active ?? true,
        created_at: new Date().toISOString(),
      };
      this.setStorage('teams', [...teams, newTeam]);
      return newTeam;
    }
  }

  public deleteTeam(id: string): void {
    const teams = this.getTeams().filter((t) => t.id !== id);
    this.setStorage('teams', teams);
  }

  // --- MATCHES & TASKS ---
  public getMatches(): Match[] {
    return this.getStorage<Match[]>('matches', INITIAL_MATCHES);
  }

  public getTasks(): DesignTask[] {
    const tasks = this.getStorage<DesignTask[]>('tasks', INITIAL_TASKS);
    const matches = this.getMatches();
    const teams = this.getTeams();
    const clubs = this.getClubs();

    return tasks.map((task) => {
      const match = matches.find((m) => m.id === task.match_id);
      const team = match ? teams.find((t) => t.id === match.team_id) : undefined;
      const club = match ? clubs.find((c) => c.id === match.club_id) : undefined;
      return { ...task, match, team, club };
    });
  }

  public saveMatch(matchData: Omit<Match, 'id' | 'created_at'>): { match: Match; tasks: DesignTask[] } {
    const matches = this.getMatches();
    const newMatch: Match = {
      ...matchData,
      id: `match-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      created_at: new Date().toISOString(),
    };

    const updatedMatches = [newMatch, ...matches];
    this.setStorage('matches', updatedMatches);

    // Auto-generate design tasks based on team reminder rules!
    const teams = this.getTeams();
    const team = teams.find((t) => t.id === matchData.team_id);
    const rules = team?.reminder_rules && team.reminder_rules.length > 0
      ? team.reminder_rules
      : team?.category === 'youth'
      ? [{ id: 'r-default', days_before: 2, task_type: 'match_design', task_label_en: 'Youth Match Design', task_label_ar: 'تصميم الفئات' }]
      : [
          { id: 'r-d1', days_before: 5, task_type: 'match_design', task_label_en: 'Match Design', task_label_ar: 'تصميم المباراة' },
          { id: 'r-d2', days_before: 2, task_type: 'match_day_design', task_label_en: 'Match Day Design', task_label_ar: 'تصميم يوم المباراة' },
        ];

    const matchDateObj = new Date(`${matchData.match_date}T${matchData.match_time}:00`);
    const newTasks: DesignTask[] = rules.map((rule) => {
      const dueDateObj = new Date(matchDateObj.getTime() - rule.days_before * 24 * 60 * 60 * 1000);
      return {
        id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        match_id: newMatch.id,
        task_type: rule.task_type,
        due_at: dueDateObj.toISOString(),
        status: 'not_started',
        created_at: new Date().toISOString(),
      };
    });

    const currentTasks = this.getStorage<DesignTask[]>('tasks', INITIAL_TASKS);
    this.setStorage('tasks', [...newTasks, ...currentTasks]);

    // Generate notifications
    const settings = this.getSettings();
    const club = this.getClubs().find((c) => c.id === matchData.club_id);
    const newNotifs: NotificationLog[] = newTasks.map((t) => ({
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      user_id: settings.user_id,
      match_id: newMatch.id,
      task_id: t.id,
      notification_type: t.task_type,
      scheduled_for: t.due_at,
      status: 'pending',
      club_name: club?.name,
      team_name: team?.name,
      opponent: matchData.opponent,
    }));

    const currentNotifs = this.getNotifications();
    this.setStorage('notifications', [...newNotifs, ...currentNotifs]);

    return { match: newMatch, tasks: newTasks };
  }

  public updateTaskStatus(taskId: string, status: TaskStatus): DesignTask {
    const tasks = this.getStorage<DesignTask[]>('tasks', INITIAL_TASKS);
    const updated = tasks.map((t) =>
      t.id === taskId
        ? {
            ...t,
            status,
            completed_at: status === 'completed' || status === 'delivered' ? new Date().toISOString() : undefined,
          }
        : t
    );
    this.setStorage('tasks', updated);
    return this.getTasks().find((t) => t.id === taskId)!;
  }

  public deleteMatch(matchId: string): void {
    const matches = this.getMatches().filter((m) => m.id !== matchId);
    const tasks = this.getStorage<DesignTask[]>('tasks', INITIAL_TASKS).filter((t) => t.match_id !== matchId);
    this.setStorage('matches', matches);
    this.setStorage('tasks', tasks);
  }

  // --- IMPORTS HISTORY ---
  public getImports(): ImportRecord[] {
    return this.getStorage<ImportRecord[]>('imports', INITIAL_IMPORTS);
  }

  public addImportRecord(record: Omit<ImportRecord, 'id' | 'created_at' | 'user_id'>): ImportRecord {
    const imports = this.getImports();
    const newRecord: ImportRecord = {
      ...record,
      id: `imp-${Date.now()}`,
      user_id: 'user-default',
      created_at: new Date().toISOString(),
    };
    this.setStorage('imports', [newRecord, ...imports]);
    return newRecord;
  }

  // --- SETTINGS & NOTIFICATIONS ---
  public getSettings(): NotificationSettings {
    return this.getStorage<NotificationSettings>('settings', INITIAL_SETTINGS);
  }

  public updateSettings(settings: Partial<NotificationSettings>): NotificationSettings {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    this.setStorage('settings', updated);
    return updated;
  }

  public getNotifications(): NotificationLog[] {
    return this.getStorage<NotificationLog[]>('notifications', INITIAL_NOTIFICATIONS);
  }

  // Check for duplicate matches during file import
  public checkDuplicate(teamId: string, opponent: string, date: string, time: string): boolean {
    const matches = this.getMatches();
    const cleanOpponent = opponent.trim().toLowerCase();
    return matches.some(
      (m) =>
        m.team_id === teamId &&
        m.match_date === date &&
        m.opponent.trim().toLowerCase() === cleanOpponent
    );
  }
}

export const store = new MatchFlowStore();
