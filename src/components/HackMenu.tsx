import { useState } from 'react';
import {
  Target,
  Shield,
  Crosshair,
  User,
  LogOut,
  Settings,
  Activity,
  Lock,
  MousePointerClick,
  Focus
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface MenuOption {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  enabled: boolean;
}

export function HackMenu() {
  const { user, logout } = useAuth();
  const [menuOptions, setMenuOptions] = useState<MenuOption[]>([
    {
      id: 'trick',
      name: 'Trick',
      description: 'Sistema avançado de mira e precisão',
      icon: Target,
      enabled: false,
    },
    {
      id: 'precision',
      name: 'Precision',
      description: 'Aumenta a precisão e acurácia dos disparos',
      icon: Focus,
      enabled: false,
    },
    {
      id: 'sensiflow',
      name: 'SensiFlow',
      description: 'Ajuste de sensibilidade e controle de movimento',
      icon: MousePointerClick,
      enabled: false,
    },
    {
      id: 'norecoil',
      name: 'No Recoil 35%',
      description: 'Reduz 35% do recuo das armas',
      icon: Crosshair,
      enabled: false,
    },
    {
      id: 'rcs',
      name: 'RCS',
      description: 'Recoil Control System - Controle automático de recuo',
      icon: Shield,
      enabled: false,
    },
    {
      id: 'aimlock',
      name: 'AimLock 20%',
      description: 'Sistema de travamento de mira com 20% de precisão',
      icon: Lock,
      enabled: false,
    },
  ]);

  const toggleOption = (id: string) => {
    setMenuOptions(options =>
      options.map(option =>
        option.id === id ? { ...option, enabled: !option.enabled } : option
      )
    );
  };

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-slate-900/80 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl border border-blue-500/30 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 sm:p-5 md:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                <div className="p-2 sm:p-2.5 md:p-3 bg-white/10 rounded-lg sm:rounded-xl backdrop-blur">
                  <Activity className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight">Tamashi IOS</h1>
                  <p className="text-blue-100 text-xs sm:text-sm">Sistema de controle avançado</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 md:gap-4 w-full sm:w-auto">
                <div className="flex items-center gap-1.5 sm:gap-2 bg-white/10 px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg backdrop-blur flex-1 sm:flex-initial justify-center">
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-white flex-shrink-0" />
                  <span className="text-white font-medium text-xs sm:text-sm truncate">{user?.username}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 sm:gap-2 bg-red-500/20 active:bg-red-500/30 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-white border border-red-500/50 text-xs sm:text-sm min-h-[44px] sm:min-h-0"
                >
                  <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 md:p-6 lg:p-8">
            <div className="mb-4 sm:mb-5 md:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white">Funcionalidades</h2>
              <button className="flex items-center gap-2 bg-slate-800/50 active:bg-slate-800/70 px-3 sm:px-4 py-2 rounded-lg transition-all text-blue-400 border border-blue-500/30 text-sm sm:text-base w-full sm:w-auto justify-center min-h-[44px] sm:min-h-0">
                <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm md:text-base">Configurações</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {menuOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <div
                    key={option.id}
                    className={`bg-slate-800/50 border rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 transition-all cursor-pointer active:scale-[0.98] sm:hover:scale-105 touch-manipulation min-h-[140px] sm:min-h-[160px] ${
                      option.enabled
                        ? 'border-blue-500 shadow-lg shadow-blue-500/50'
                        : 'border-slate-700/50 sm:hover:border-blue-500/50'
                    }`}
                    onClick={() => toggleOption(option.id)}
                  >
                    <div className="flex items-start justify-between mb-3 sm:mb-4">
                      <div className={`p-2 sm:p-2.5 md:p-3 rounded-lg ${
                        option.enabled
                          ? 'bg-blue-500/20'
                          : 'bg-slate-700/50'
                      }`}>
                        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
                          option.enabled ? 'text-blue-400' : 'text-slate-400'
                        }`} />
                      </div>
                      <div className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                        option.enabled
                          ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                          : 'bg-slate-700/50 text-slate-400 border border-slate-600/50'
                      }`}>
                        {option.enabled ? 'ATIVO' : 'INATIVO'}
                      </div>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 sm:mb-2 leading-tight">{option.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{option.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-slate-400 mb-1.5 sm:mb-2">Status</p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <p className="text-base sm:text-lg font-bold text-green-400">ONLINE</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-slate-400 mb-1.5 sm:mb-2">Tricks Ativos</p>
                  <p className="text-xl sm:text-2xl font-bold text-blue-400">
                    {menuOptions.filter(opt => opt.enabled).length}
                  </p>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6">
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-slate-400 mb-1.5 sm:mb-2">Versão</p>
                  <p className="text-base sm:text-lg font-bold text-slate-300">v2.5.1</p>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}
