const API_BASE_URL = 'https://verexauth.squareweb.app/api/app';
const APP_SLUG = 'trickios';

interface LoginResponse {
  success: boolean;
  message?: string;
  error?: string;
}

interface RegisterResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Faz login na API de autenticação
 */
export async function login(
  username: string,
  password: string
): Promise<{ success: boolean; error?: string; message?: string }> {
  try {
    // Validar se os campos não estão vazios
    if (!username || !username.trim()) {
      return { success: false, error: 'O nome de usuário é obrigatório' };
    }
    if (!password || !password.trim()) {
      return { success: false, error: 'A senha é obrigatória' };
    }

    const url = `${API_BASE_URL}/${APP_SLUG}/login`;
    
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
    
    // Criar o JSON payload (igual ao código C++)
    // Usar "*" como HWID fixo para todos os usuários
    const payload = {
      username: trimmedUsername,
      password: trimmedPassword,
      hwid: '*',
    };
    
    const payloadString = JSON.stringify(payload);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: payloadString,
    });

    // Verificar se a resposta é JSON válido
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      await response.text(); // Consumir a resposta
      return { 
        success: false, 
        error: `Erro do servidor (${response.status}): ${response.statusText}` 
      };
    }

    const data: LoginResponse = await response.json();

    // Processar a resposta do servidor (igual ao código C++)
    if (data.error) {
      return { success: false, error: data.error };
    } else {
      return { success: true, message: data.message || 'Login realizado com sucesso' };
    }
  } catch (error) {
    if (error instanceof Error) {
      return { 
        success: false, 
        error: `Erro de conexão: ${error.message}` 
      };
    }
    return { 
      success: false, 
      error: 'Erro de conexão. Verifique sua internet e tente novamente.' 
    };
  }
}

/**
 * Registra um novo usuário na API de autenticação
 */
export async function register(
  username: string,
  password: string,
  key: string
): Promise<{ success: boolean; error?: string; message?: string }> {
  try {
    // Validar se os campos não estão vazios
    if (!username || !username.trim()) {
      return { success: false, error: 'O nome de usuário é obrigatório' };
    }
    if (!password || !password.trim()) {
      return { success: false, error: 'A senha é obrigatória' };
    }
    if (!key || !key.trim()) {
      return { success: false, error: 'A key de registro é obrigatória' };
    }

    const url = `${API_BASE_URL}/${APP_SLUG}/register`;
    
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
    const trimmedKey = key.trim();
    
    // Criar o JSON payload (igual ao código C++)
    // Usar "*" como HWID fixo para todos os usuários
    const payload = {
      username: trimmedUsername,
      password: trimmedPassword,
      key: trimmedKey,
      hwid: '*',
    };
    
    const payloadString = JSON.stringify(payload);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: payloadString,
    });

    // Verificar se a resposta é JSON válido
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      await response.text(); // Consumir a resposta
      return { 
        success: false, 
        error: `Erro do servidor (${response.status}): ${response.statusText}` 
      };
    }

    const data: RegisterResponse = await response.json();

    // Processar a resposta do servidor (igual ao código C++)
    if (data.error) {
      return { success: false, error: data.error };
    } else {
      return { success: true, message: data.message || 'Conta criada com sucesso' };
    }
  } catch (error) {
    if (error instanceof Error) {
      return { 
        success: false, 
        error: `Erro de conexão: ${error.message}` 
      };
    }
    return { 
      success: false, 
      error: 'Erro de conexão. Verifique sua internet e tente novamente.' 
    };
  }
}

/**
 * Salva credenciais no localStorage (similar ao código C++)
 */
export function saveCredentials(username: string, password: string): void {
  try {
    const credentials = {
      username,
      password,
      savedAt: Date.now(),
    };
    localStorage.setItem('hackMenuCredentials', JSON.stringify(credentials));
  } catch (error) {
    // Silently fail
  }
}

/**
 * Carrega credenciais salvas do localStorage
 */
export function loadCredentials(): { username: string; password: string } | null {
  try {
    const stored = localStorage.getItem('hackMenuCredentials');
    if (stored) {
      const credentials = JSON.parse(stored);
      return {
        username: credentials.username || '',
        password: credentials.password || '',
      };
    }
  } catch (error) {
    // Silently fail
  }
  return null;
}

/**
 * Remove credenciais salvas
 */
export function clearCredentials(): void {
  try {
    localStorage.removeItem('hackMenuCredentials');
  } catch (error) {
    // Silently fail
  }
}

