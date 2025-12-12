/**
 * JWT Token Utilities for AE Tech Expo 2026
 * 
 * These utilities help with JWT token inspection and debugging.
 * The Blink SDK handles all token management automatically.
 */

interface JWTPayload {
  sub: string; // User ID
  email: string;
  role?: string;
  iat: number; // Issued at
  exp: number; // Expiration
}

/**
 * Decode JWT token payload (without verification)
 * Use for debugging only - never trust client-side decoded tokens
 */
export function decodeJWT(token: string): JWTPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      console.error('Invalid JWT format');
      return null;
    }

    const payload = parts[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return decoded;
  } catch (error) {
    console.error('Failed to decode JWT:', error);
    return null;
  }
}

/**
 * Check if JWT token is expired
 */
export function isTokenExpired(token: string): boolean {
  const payload = decodeJWT(token);
  if (!payload) return true;

  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}

/**
 * Get token expiration time as Date object
 */
export function getTokenExpiration(token: string): Date | null {
  const payload = decodeJWT(token);
  if (!payload) return null;

  return new Date(payload.exp * 1000);
}

/**
 * Get time until token expires (in seconds)
 */
export function getTimeUntilExpiration(token: string): number | null {
  const payload = decodeJWT(token);
  if (!payload) return null;

  const now = Math.floor(Date.now() / 1000);
  return Math.max(0, payload.exp - now);
}

/**
 * Format token info for debugging
 */
export function debugToken(token: string): string {
  const payload = decodeJWT(token);
  if (!payload) return 'Invalid token';

  const expiration = getTokenExpiration(token);
  const timeLeft = getTimeUntilExpiration(token);
  const expired = isTokenExpired(token);

  return `
JWT Token Debug Info:
- User ID: ${payload.sub}
- Email: ${payload.email}
- Role: ${payload.role || 'Not specified'}
- Issued: ${new Date(payload.iat * 1000).toLocaleString()}
- Expires: ${expiration?.toLocaleString()}
- Time Left: ${timeLeft ? Math.floor(timeLeft / 60) + ' minutes' : 'Expired'}
- Status: ${expired ? '❌ EXPIRED' : '✅ VALID'}
  `.trim();
}

/**
 * Get current auth token from localStorage
 * Note: Blink SDK stores token automatically
 */
export function getCurrentToken(): string | null {
  // Blink SDK stores the token, check common storage keys
  const possibleKeys = ['blink_auth_token', 'blink_jwt', 'auth_token'];
  
  for (const key of possibleKeys) {
    const token = localStorage.getItem(key);
    if (token) return token;
  }
  
  return null;
}
