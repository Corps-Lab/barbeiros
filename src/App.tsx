import React from 'react';
import { useTheme } from "./providers/theme-provider";
import Dashboard from "./pages/Dashboard";
import Intelligence from "./pages/Intelligence";
import MasterPanel from "./pages/MasterPanel";
import SchedulingApp from "./pages/client/SchedulingApp";
import { Button } from "./components/ui/Button";

function App() {
  const { theme } = useTheme();
  const [view, setView] = React.useState<'dashboard' | 'intelligence' | 'master' | 'client'>('dashboard');

  return (
    <div className={theme}>
        <div className="fixed bottom-4 right-4 z-[100] flex gap-2 bg-bg-surface/80 backdrop-blur p-2 rounded-full border border-border-primary shadow-2xl scale-75 md:scale-100 origin-bottom-right">
            <Button variant={view === 'dashboard' ? 'primary' : 'ghost'} size="sm" onClick={() => setView('dashboard')} className="rounded-full">ERP</Button>
            <Button variant={view === 'intelligence' ? 'primary' : 'ghost'} size="sm" onClick={() => setView('intelligence')} className="rounded-full">BI</Button>
            <Button variant={view === 'master' ? 'primary' : 'ghost'} size="sm" onClick={() => setView('master')} className="rounded-full">Master</Button>
            <Button variant={view === 'client' ? 'primary' : 'ghost'} size="sm" onClick={() => setView('client')} className="rounded-full">PWA</Button>
        </div>

        {view === 'dashboard' && <Dashboard />}
        {view === 'intelligence' && <Intelligence />}
        {view === 'master' && <MasterPanel />}
        {view === 'client' && <SchedulingApp />}
    </div>
  );
}

export default App;
