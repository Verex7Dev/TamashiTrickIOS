import { useState } from 'react';
import { Lock, User, Key } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface RegisterScreenProps {
  onSwitchToLogin: () => void;
}

export function RegisterScreen({ onSwitchToLogin }: RegisterScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validar campos antes de enviar
    if (!username || !username.trim()) {
      setError('O nome de usuário é obrigatório');
      setLoading(false);
      return;
    }

    if (!password || password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      setLoading(false);
      return;
    }

    if (!key || !key.trim()) {
      setError('A key de registro é obrigatória');
      setLoading(false);
      return;
    }

    console.log('RegisterScreen - Valores antes de enviar:', {
      username: username.trim(),
      password: password ? `*** (${password.length} chars)` : 'EMPTY',
      key: key.trim() ? `*** (${key.trim().length} chars)` : 'EMPTY'
    });

    const result = await register(username.trim(), password, key.trim());

    if (!result.success) {
      setError(result.error || 'Erro ao criar conta');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4">
      <div className="bg-slate-900/80 backdrop-blur-md p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-md border border-blue-500/30">
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-block p-2.5 sm:p-3 bg-blue-500/20 rounded-lg sm:rounded-xl mb-3 sm:mb-4">
            <User className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1.5 sm:mb-2">CRIAR CONTA</h1>
          <p className="text-blue-300 text-xs sm:text-sm">Registre-se para acessar o menu</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 md:space-y-6">
          <div>
            <label className="block text-blue-300 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-800/50 border border-blue-500/30 rounded-lg pl-9 sm:pl-10 pr-4 py-3 sm:py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-base"
                placeholder="Escolha um username"
                required
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label className="block text-blue-300 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
              Senha
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-blue-500/30 rounded-lg pl-9 sm:pl-10 pr-4 py-3 sm:py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-base"
                placeholder="Crie uma senha forte"
                required
                autoComplete="new-password"
              />
            </div>
          </div>

          <div>
            <label className="block text-blue-300 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
              Key de Registro
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
              <input
                type="text"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                className="w-full bg-slate-800/50 border border-blue-500/30 rounded-lg pl-9 sm:pl-10 pr-4 py-3 sm:py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-base"
                placeholder="Digite a key de registro"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-2.5 sm:p-3 text-red-300 text-xs sm:text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 active:from-blue-500 active:to-blue-400 text-white font-semibold py-3.5 sm:py-3 rounded-lg transition-all active:scale-[0.98] sm:hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-blue-500/50 text-base sm:text-base min-h-[48px] touch-manipulation"
          >
            {loading ? 'Criando conta...' : 'CRIAR CONTA'}
          </button>
        </form>

        <div className="mt-5 sm:mt-6 text-center">
          <button
            onClick={onSwitchToLogin}
            className="text-blue-400 active:text-blue-300 text-xs sm:text-sm transition-colors py-2 touch-manipulation"
          >
            Já tem conta? <span className="font-semibold">Fazer login</span>
          </button>
        </div>
      </div>
    </div>
  );
}
