/**
 * Gera um identificador único (HWID) baseado em características do navegador
 * Similar ao HWID usado no código C++, mas adaptado para navegadores web
 */

export async function getHWID(): Promise<string> {
  const components: string[] = [];

  try {
    // User Agent
    components.push(navigator.userAgent);

    // Language
    components.push(navigator.language);

    // Platform
    components.push(navigator.platform);

    // Screen resolution
    components.push(`${screen.width}x${screen.height}x${screen.colorDepth}`);

    // Timezone
    components.push(Intl.DateTimeFormat().resolvedOptions().timeZone);

    // Canvas fingerprint (simplificado)
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.textBaseline = 'top';
        ctx.font = '14px Arial';
        ctx.fillText('HWID-Fingerprint', 2, 2);
        components.push(canvas.toDataURL());
      }
    } catch (e) {
      // Canvas não disponível
    }

    // WebGL fingerprint
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl && 'getExtension' in gl) {
        const webgl = gl as WebGLRenderingContext;
        const debugInfo = webgl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
          components.push(webgl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) as string);
          components.push(webgl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) as string);
        }
      }
    } catch (e) {
      // WebGL não disponível
    }

    // Hardware concurrency
    components.push(navigator.hardwareConcurrency?.toString() || '0');

    // Device memory (se disponível)
    if ('deviceMemory' in navigator) {
      components.push((navigator as any).deviceMemory?.toString() || '0');
    }

    // Local storage disponível
    try {
      localStorage.setItem('__hwid_test__', '1');
      localStorage.removeItem('__hwid_test__');
      components.push('localStorage:true');
    } catch (e) {
      components.push('localStorage:false');
    }

    // Session storage disponível
    try {
      sessionStorage.setItem('__hwid_test__', '1');
      sessionStorage.removeItem('__hwid_test__');
      components.push('sessionStorage:true');
    } catch (e) {
      components.push('sessionStorage:false');
    }

    // Concatenar e criar hash simples
    const combined = components.join('|');
    
    // Criar um hash simples (não criptograficamente seguro, mas suficiente para fingerprinting)
    let hash = 0;
    for (let i = 0; i < combined.length; i++) {
      const char = combined.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    
    return Math.abs(hash).toString(16);
  } catch (error) {
    // Fallback: usar timestamp + random se algo falhar
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }
}

