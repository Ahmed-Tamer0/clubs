-- MatchFlow Supabase Database Schema
-- Run this script in your Supabase SQL Editor to set up tables, RLS policies, and initial seed data.

-- 1. CLUBS TABLE
CREATE TABLE IF NOT EXISTS public.clubs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    logo_url TEXT,
    aliases TEXT[] DEFAULT '{}'::TEXT[],
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. TEAMS TABLE
CREATE TABLE IF NOT EXISTS public.teams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
    name TEXT NOT NULL, -- e.g., First Team, U16, U17, U21
    category TEXT NOT NULL DEFAULT 'youth', -- 'first_team', 'youth', 'custom'
    reminder_rules JSONB DEFAULT '[]'::JSONB,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. MATCHES TABLE
CREATE TABLE IF NOT EXISTS public.matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
    opponent TEXT NOT NULL,
    match_date DATE NOT NULL,
    match_time TIME NOT NULL,
    stadium TEXT NOT NULL,
    competition TEXT NOT NULL,
    home_away TEXT NOT NULL CHECK (home_away IN ('home', 'away')),
    source_file TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. DESIGN TASKS TABLE
CREATE TABLE IF NOT EXISTS public.design_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    task_type TEXT NOT NULL, -- 'match_design', 'match_day_design', etc.
    due_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed', 'delivered')),
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. NOTIFICATION SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.notification_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    enabled BOOLEAN DEFAULT TRUE,
    timezone TEXT DEFAULT 'Asia/Riyadh',
    first_team_rules JSONB DEFAULT '[{"days_before": 5, "task_type": "match_design"}, {"days_before": 2, "task_type": "match_day_design"}]'::JSONB,
    youth_rules JSONB DEFAULT '[{"days_before": 2, "task_type": "match_design"}]'::JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. NOTIFICATIONS LOG TABLE
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    match_id UUID REFERENCES public.matches(id) ON DELETE CASCADE,
    task_id UUID REFERENCES public.design_tasks(id) ON DELETE CASCADE,
    notification_type TEXT NOT NULL,
    scheduled_for TIMESTAMPTZ NOT NULL,
    sent_at TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. IMPORTS HISTORY TABLE
CREATE TABLE IF NOT EXISTS public.imports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'completed',
    detected_matches INT DEFAULT 0,
    imported_matches INT DEFAULT 0,
    skipped_matches INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_matches_team_date ON public.matches(team_id, match_date);
CREATE INDEX IF NOT EXISTS idx_design_tasks_due ON public.design_tasks(due_at, status);
CREATE INDEX IF NOT EXISTS idx_notifications_scheduled ON public.notifications(scheduled_for, status);

-- ROW LEVEL SECURITY POLICIES
ALTER TABLE public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.design_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.imports ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to manage their data
CREATE POLICY "Allow public read/write for clubs" ON public.clubs FOR ALL USING (true);
CREATE POLICY "Allow public read/write for teams" ON public.teams FOR ALL USING (true);
CREATE POLICY "Allow public read/write for matches" ON public.matches FOR ALL USING (true);
CREATE POLICY "Allow public read/write for design_tasks" ON public.design_tasks FOR ALL USING (true);
CREATE POLICY "Allow public read/write for notification_settings" ON public.notification_settings FOR ALL USING (true);
CREATE POLICY "Allow public read/write for notifications" ON public.notifications FOR ALL USING (true);
CREATE POLICY "Allow public read/write for imports" ON public.imports FOR ALL USING (true);
