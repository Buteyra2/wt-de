import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { QuickAddModal } from './components/QuickAddModal';
import { AuthModal } from './components/AuthModal';
import { Home } from './pages/Home';
import { Tasks } from './pages/Tasks';
import { StudySpace } from './pages/StudySpace';
import { FocusMode } from './pages/FocusMode';
import { Habits } from './pages/Habits';
import { BrainDump } from './pages/BrainDump';
import { TaskBreakdown } from './pages/TaskBreakdown';
import { LearningCorner } from './pages/LearningCorner';
import { SocialFeed } from './pages/SocialFeed';
import { Progress } from './pages/Progress';
import { Profile } from './pages/Profile';
import { Sparkles, WifiOff } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentTab, toastMessage, authModalOpen, setAuthModalOpen, isOnline } = useApp();

  const renderActiveTab = () => {
    switch (currentTab) {
      case 'home':
        return <Home />;
      case 'tasks':
        return <Tasks />;
      case 'breakdown':
        return <TaskBreakdown />;
      case 'study':
        return <StudySpace />;
      case 'focus':
        return <FocusMode />;
      case 'habits':
        return <Habits />;
      case 'braindump':
        return <BrainDump />;
      case 'learning':
        return <LearningCorner />;
      case 'social':
        return <SocialFeed />;
      case 'progress':
        return <Progress />;
      case 'profile':
        return <Profile />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-ink-900 font-sans selection:bg-lavender-200 selection:text-lavender-900">
      {/* Offline Status Top Pill if disconnected */}
      {!isOnline && (
        <div className="bg-pink-100 text-pink-900 text-[11px] font-medium py-1 px-4 text-center border-b border-pink-200 flex items-center justify-center gap-1.5">
          <WifiOff className="w-3.5 h-3.5 text-pink-700" />
          <span>Şu an çevrimdışısınız. Değişiklikleriniz cihazınızda güvenle saklanıyor.</span>
        </div>
      )}

      {/* Navigation (Desktop sidebar + Mobile headers & bars) */}
      <Navbar />

      {/* Main Content Area */}
      <main className="lg:pl-64 transition-all">
        <div className="px-4 py-5 sm:px-8 sm:py-8 max-w-5xl mx-auto">
          {renderActiveTab()}
        </div>
      </main>

      {/* Quick Add Modal */}
      <QuickAddModal />

      {/* Auth Modal (Passwordless OTP / Magic Link) */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-20 lg:bottom-8 right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-8 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="px-4 py-2.5 rounded-2xl bg-ink-900/90 text-white backdrop-blur-md shadow-soft-lg flex items-center gap-2.5 text-xs font-medium border border-ink-700/50">
            <Sparkles className="w-4 h-4 text-lavender-300 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
