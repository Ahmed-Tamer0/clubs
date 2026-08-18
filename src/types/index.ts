export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'delivered';

export type TeamCategory = 'first_team' | 'youth' | 'custom';

export type HomeAway = 'home' | 'away';

export interface ReminderRule {
  id: string;
  days_before: number;
  task_type: string;
  task_label_en: string;
  task_label_ar: string;
}

export interface Club {
  id: string;
  name: string;
  logo_url: string;
  aliases: string[];
  active: boolean;
  created_at: string;
  user_id?: string;
}

export interface Team {
  id: string;
  club_id: string;
  name: string; // e.g. "First Team", "U16", "U17", "U19", "U21"
  category: TeamCategory;
  reminder_rules: ReminderRule[];
  active: boolean;
  created_at: string;
}

export interface Match {
  id: string;
  team_id: string;
  club_id: string;
  opponent: string;
  match_date: string; // YYYY-MM-DD
  match_time: string; // HH:mm
  stadium: string;
  competition: string;
  home_away: HomeAway;
  source_file?: string;
  created_at: string;
}

export interface DesignTask {
  id: string;
  match_id: string;
  task_type: string;
  due_at: string; // ISO DateTime string
  status: TaskStatus;
  completed_at?: string;
  created_at: string;
  // Joined fields for easy rendering
  match?: Match;
  club?: Club;
  team?: Team;
}

export interface NotificationSettings {
  id: string;
  user_id: string;
  email: string;
  enabled: boolean;
  timezone: string; // default "Asia/Riyadh"
  first_team_rules: ReminderRule[];
  youth_rules: ReminderRule[];
}

export interface NotificationLog {
  id: string;
  user_id: string;
  match_id: string;
  task_id: string;
  notification_type: string;
  scheduled_for: string;
  sent_at?: string;
  status: 'pending' | 'sent' | 'failed';
  error_message?: string;
  // Joined info for drawer
  club_name?: string;
  team_name?: string;
  opponent?: string;
}

export interface ImportRecord {
  id: string;
  user_id: string;
  file_name: string;
  file_type: string;
  status: 'completed' | 'failed' | 'partial';
  detected_matches: number;
  imported_matches: number;
  skipped_matches: number;
  created_at: string;
}

export interface ExtractedMatch {
  temp_id: string;
  club_id: string | null;
  club_name: string;
  team_id: string | null;
  team_name: string;
  opponent: string;
  match_date: string;
  match_time: string;
  stadium: string;
  competition: string;
  home_away: HomeAway;
  confidence: {
    stadium: boolean;
    competition: boolean;
    team: boolean;
    date: boolean;
  };
  warnings: string[];
  is_duplicate: boolean;
  selected: boolean;
}

export type Language = 'en' | 'ar';

export type ThemeMode = 'dark' | 'light' | 'system';
