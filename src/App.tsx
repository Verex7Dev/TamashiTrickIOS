import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ParticleBackground } from './components/ParticleBackground';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { HackMenu } from './components/HackMenu';

function AppContent() {
  const [showRegister, setShowRegister] = useState(false);
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center">
        <div className="text-blue-400 text-xl">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10">
        {user ? (
          <HackMenu />
        ) : showRegister ? (
          <RegisterScreen onSwitchToLogin={() => setShowRegister(false)} />
        ) : (
          <LoginScreen onSwitchToRegister={() => setShowRegister(true)} />
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
