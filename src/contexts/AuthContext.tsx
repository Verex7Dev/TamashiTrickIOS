import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { login as apiLogin, register as apiRegister, saveCredentials, loadCredentials, clearCredentials } from '../lib/authApi';

interface User {
  id: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (username: string, password: string, key: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('hackMenuUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const result = await apiLogin(username, password);

      if (!result.success) {
        return { success: false, error: result.error || 'Username ou senha incorretos' };
      }

      // Salvar credenciais (opcional, similar ao código C++)
      saveCredentials(username, password);

      // Criar objeto de usuário (a API não retorna id, então usamos username como id temporário)
      const userData: User = { 
        id: username, // Usando username como id temporário
        username: username 
      };
      
      setUser(userData);
      localStorage.setItem('hackMenuUser', JSON.stringify(userData));
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Erro ao fazer login' };
    }
  };

  const register = async (username: string, password: string, key: string) => {
    try {
      const result = await apiRegister(username, password, key);

      if (!result.success) {
        return { success: false, error: result.error || 'Erro ao criar conta' };
      }

      // Salvar credenciais após registro bem-sucedido
      saveCredentials(username, password);

      // Criar objeto de usuário
      const userData: User = { 
        id: username, // Usando username como id temporário
        username: username 
      };
      
      setUser(userData);
      localStorage.setItem('hackMenuUser', JSON.stringify(userData));
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Erro ao criar conta' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hackMenuUser');
    // Opcional: limpar credenciais também
    // clearCredentials();
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
