import { useEffect, useState } from 'react';
import { useGlobalState } from './context/GlobalStateContext';
import { Sidebar } from './components/Sidebar';
import { NotificationSystem } from './components/NotificationSystem';
import { TimerController } from './components/TimerController';
import bgImage from './assets/background-image1.png';

// Views
import { Dashboard } from './views/Dashboard';
import { Tasks } from './views/Tasks';
import { Pomodoro } from './views/Pomodoro';
import { Goals } from './views/Goals';
import { Notes } from './views/Notes';
import { Performance } from './views/Performance';
import { Revision } from './views/Revision';

function App() {
  const { state } = useGlobalState();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Hide loader once app starts mounting and state is ready
    const timer = setTimeout(() => {
      setInitialized(true);
      (window as any).hideGlobalLoader?.();
    }, 800); // Allow loader aesthetic

    return () => clearTimeout(timer);
  }, []);

  if (!initialized) return null;

  const renderView = () => {
    switch (state.ui.currentView) {
      case 'Dashboard': return <Dashboard />;
      case 'Tasks': return <Tasks />;
      case 'Pomodoro': return <Pomodoro />;
      case 'Goals': return <Goals />;
      case 'Notes': return <Notes />;
      case 'Performance': return <Performance />;
      case 'Revision': return <Revision />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={styles.appContainer}>
      <img
        src={bgImage}
        alt="Background"
        style={styles.bgImage}
      />

      <div style={styles.contentOverlay}>
        {/* Hide Sidebar if Focus Mode is active */}
        {!state.ui.focusModeActive && <Sidebar />}
        
        <main style={{
          ...styles.mainContent,
          width: state.ui.focusModeActive ? '100%' : `calc(100% - ${state.ui.isSidebarCollapsed ? '80px' : '240px'})`,
        }}>
          {renderView()}
        </main>

        <TimerController />
        <NotificationSystem />
      </div>
    </div>
  );
}

const styles = {
  appContainer: {
    display: 'flex',
    height: '100vh',
    width: '100vw',
    overflow: 'hidden',
    backgroundColor: '#000',
    position: 'relative' as const,
  },
  bgImage: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain' as const,
    zIndex: 0,
  },
  contentOverlay: {
    position: 'relative' as const,
    display: 'flex',
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  mainContent: {
    flex: 1,
    height: '100%',
    overflowY: 'auto' as const,
    position: 'relative' as const,
    transition: 'width 0.3s ease',
  }
};

export default App;
