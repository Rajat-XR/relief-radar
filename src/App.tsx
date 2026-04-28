import { useState, useEffect, useCallback } from 'react';
import type { Need, Volunteer, MatchResult } from './types';
import { MOCK_VOLUNTEERS, SAMPLE_NEEDS, getCoordinatesForLocation } from './data/mockData';
import { parseFieldReport } from './services/geminiService';
import { matchVolunteers } from './utils/matchEngine';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import NewReportModal from './components/NewReportModal';
import VolunteerMatchModal from './components/VolunteerMatchModal';
import PlaceholderPage from './components/PlaceholderPage';
import MapView from './components/MapView';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, data: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    console.warn('Failed to save to localStorage');
  }
}

export default function App() {
  // Data
  const [needs, setNeeds] = useState<Need[]>(() => loadFromStorage('relief_radar_needs', SAMPLE_NEEDS));
  const [volunteers, setVolunteers] = useState<Volunteer[]>(() => loadFromStorage('relief_radar_volunteers', MOCK_VOLUNTEERS));

  // UI
  const [activeTab, setActiveTab] = useState('overview');
  const [showNewReport, setShowNewReport] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [selectedNeed, setSelectedNeed] = useState<Need | null>(null);
  const [matchResults, setMatchResults] = useState<MatchResult[]>([]);

  // Theme
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('relief_radar_theme');
    return saved ? saved === 'dark' : false; // Default to light mode
  });

  // Apply theme to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('relief_radar_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Persist
  useEffect(() => saveToStorage('relief_radar_needs', needs), [needs]);
  useEffect(() => saveToStorage('relief_radar_volunteers', volunteers), [volunteers]);

  const handleReportSubmit = useCallback(async (cleanedText: string) => {
    const parsed = await parseFieldReport(cleanedText);
    const newNeeds: Need[] = parsed.map(item => ({
      ...item,
      id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
      coordinates: getCoordinatesForLocation(item.location_keyword),
    }));
    setNeeds(prev => [...prev, ...newNeeds]);
  }, []);

  const handleAutoMatch = useCallback((need: Need) => {
    const results = matchVolunteers(need, volunteers);
    setSelectedNeed(need);
    setMatchResults(results);
    setShowMatchModal(true);
  }, [volunteers]);

  const handleDeploy = useCallback((volunteerId: string) => {
    setVolunteers(prev => prev.map(v => v.id === volunteerId ? { ...v, status: 'Deployed' as const } : v));
    setShowMatchModal(false);
  }, []);

  return (
    <div className="h-screen flex bg-[var(--color-page-bg)]">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSettingsClick={() => setActiveTab('settings')}
      />

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          onNewReport={() => setShowNewReport(true)} 
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
        />

        <main className="flex-1 min-h-0">
          {activeTab === 'overview' && (
            <Dashboard
              needs={needs}
              volunteers={volunteers}
              onAutoMatch={handleAutoMatch}
              isDark={isDark}
            />
          )}
          {activeTab === 'map' && (
            <div className="p-6 h-full pb-8">
              <MapView needs={needs} isDark={isDark} />
            </div>
          )}
          {['reports', 'resources', 'volunteers', 'deployments', 'analytics', 'help', 'feedback', 'settings'].includes(activeTab) && (
            <PlaceholderPage tabId={activeTab} />
          )}
        </main>
      </div>

      {/* Modals */}
      <NewReportModal
        isOpen={showNewReport}
        onClose={() => setShowNewReport(false)}
        onSubmit={handleReportSubmit}
      />
      <VolunteerMatchModal
        isOpen={showMatchModal}
        onClose={() => setShowMatchModal(false)}
        need={selectedNeed}
        matches={matchResults}
        onDeploy={handleDeploy}
      />
    </div>
  );
}
