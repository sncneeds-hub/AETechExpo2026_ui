import { ReactNode, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Loader2, ShieldAlert } from 'lucide-react';
import { isTokenExpired, debugToken } from '@/lib/jwt-utils';

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Protected Route Component with JWT Validation
 * 
 * This component:
 * 1. Checks if user is authenticated (has valid JWT token)
 * 2. Validates JWT token expiration
 * 3. Redirects to login if token is invalid or expired
 * 4. Shows loading state while checking authentication
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, getToken, user } = useAuth();

  // Debug token info in development
  useEffect(() => {
    if (isAuthenticated && import.meta.env.DEV) {
      const token = getToken();
      if (token) {
        console.log('🔐 JWT Token Info:\n', debugToken(token));
      }
    }
  }, [isAuthenticated, getToken]);

  // Check token expiration
  useEffect(() => {
    if (isAuthenticated) {
      const token = getToken();
      if (token && isTokenExpired(token)) {
        console.warn('⚠️ JWT token has expired. Please login again.');
      }
    }
  }, [isAuthenticated, getToken]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
        <p className="text-sm text-muted-foreground">Validating JWT token...</p>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Additional check for token expiration
  const token = getToken();
  if (token && isTokenExpired(token)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <ShieldAlert className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-xl font-semibold mb-2">Session Expired</h2>
        <p className="text-sm text-muted-foreground mb-4">Your JWT token has expired. Please login again.</p>
        <Navigate to="/login" replace />
      </div>
    );
  }

  // Render protected content if authenticated with valid token
  return <>{children}</>;
}
