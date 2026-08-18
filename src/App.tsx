import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { AuthModal } from './components/AuthModal';
import { DashboardView } from './views/DashboardView';
import { ClubsView } from './views/ClubsView';
import { ImportModal } from './views/ImportModal';
import { MatchDetailModal } from './views/MatchDetailModal';
import { TasksView } from './views/TasksView';
import { CalendarView } from './views/CalendarView';
import { HistoryView } from './views/HistoryView';
import { SettingsView } from './views/SettingsView';
import { store } from './services/store';
import { Club, Team, Match, DesignTask, NotificationSettings, NotificationLog, ImportRecord } from './types';

const MainApp: React.FC = () => {
  const { user } = useAuth();

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Selected match detail modal
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);

  // Import modal trigger
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // Reactive state from Store
  const [clubs, setClubs] = useState<Club[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [tasks, setTasks] = useState<DesignTask[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>(store.getSettings());
  const [notifications, setNotifications] = useState<NotificationLog[]>([]);
  const [imports, setImports] = useState<ImportRecord[]>([]);

  const refreshData = () => {
    setClubs(store.getClubs());
    setTeams(store.getTeams());
    setMatches(store.getMatches());
    setTasks(store.getTasks());
    setSettings(store.getSettings());
    setNotifications(store.getNotifications());
    setImports(store.getImports());
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Filtered dataset according to Global Search Query
  const filteredMatches = matches.filter((m) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const club = clubs.find((c) => c.id === m.club_id);
    const team = teams.find((t) => t.id === m.team_id);
    return (
      m.opponent.toLowerCase().includes(q) ||
      m.stadium.toLowerCase().includes(q) ||
      m.competition.toLowerCase().includes(q) ||
      club?.name.toLowerCase().includes(q) ||
      team?.name.toLowerCase().includes(q)
    );
  });

  const filteredTasks = tasks.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.club?.name.toLowerCase().includes(q) ||
      t.team?.name.toLowerCase().includes(q) ||
      t.match?.opponent.toLowerCase().includes(q) ||
      t.task_type.toLowerCase().includes(q)
    );
  });

  const pendingTasksCount = tasks.filter((t) => t.status === 'not_started').length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-white transition-colors flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenImport={() => setIsImportModalOpen(true)}
      />

      {/* App Body Layout */}
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar Nav */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            if (tab === 'import') {
              setIsImportModalOpen(true);
            } else {
              setActiveTab(tab);
            }
          }}
          pendingTasksCount={pendingTasksCount}
        />

        {/* Main Workspace View Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <DashboardView
              clubs={clubs}
              teams={teams}
              matches={filteredMatches}
              tasks={filteredTasks}
              onOpenMatch={(id) => setSelectedMatchId(id)}
              onOpenImport={() => setIsImportModalOpen(true)}
            />
          )}

          {activeTab === 'clubs' && (
            <ClubsView
              clubs={clubs}
              teams={teams}
              matches={matches}
              tasks={tasks}
              onRefresh={refreshData}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksView
              tasks={filteredTasks}
              clubs={clubs}
              onOpenMatch={(id) => setSelectedMatchId(id)}
              onRefresh={refreshData}
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarView
              matches={filteredMatches}
              tasks={filteredTasks}
              onOpenMatch={(id) => setSelectedMatchId(id)}
            />
          )}

          {activeTab === 'history' && (
            <HistoryView imports={imports} />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              notifications={notifications}
              onRefresh={refreshData}
            />
          )}
        </main>
      </div>

      {/* Fixture Upload Modal */}
      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        clubs={clubs}
        teams={teams}
        onImportCompleted={refreshData}
      />

      {/* Match Details & Task Workflow Modal */}
      <MatchDetailModal
        matchId={selectedMatchId}
        onClose={() => setSelectedMatchId(null)}
        matches={matches}
        tasks={tasks}
        clubs={clubs}
        teams={teams}
        onRefresh={refreshData}
      />

      {/* Authentication Modal if not logged in */}
      {!user && <AuthModal />}
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
