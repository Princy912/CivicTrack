import React, { useState } from 'react';
import { Toaster } from './components/ui/sonner';
import { CitizenAppEnhanced } from './components/CitizenAppEnhanced';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<'citizen' | 'admin'>('citizen');

  return (
    <div className="size-full">
      {currentView === 'citizen' ? (
        <CitizenAppEnhanced onSwitchToAdmin={() => setCurrentView('admin')} />
      ) : (
        <AdminDashboard onSwitchToCitizen={() => setCurrentView('citizen')} />
      )}
      <Toaster />
    </div>
  );
}