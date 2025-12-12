/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiService } from '@/services/api';

/**
 * JWT Authentication Context for AE Tech Expo 2026
 * 
 * This context uses Express API with JWT tokens:
 * - JWT tokens are created on login/signup via Express API
 * - Tokens are stored securely in localStorage
 * - Tokens are automatically included in all authenticated API requests
 * - Tokens are validated on protected routes server-side
 * - Token expiration is handled (7 days by default)
 */

interface User {
  id: string;
  email: string;
  displayName?: string;
  role?: 'admin' | 'sales' | 'user';
  metadata?: {
    phone?: string;
    organization?: string;
    registrationType?: string;
  };
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User | undefined>;
  signUp: (email: string, password: string, displayName: string, role?: 'admin' | 'sales' | 'user') => Promise<void>;
  logout: () => void;
  getToken: () => string | null;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  /**
   * Initialize - check for existing token and fetch user
   */
  useEffect(() => {
    const initAuth = async () => {
      const token = apiService.getAuthToken();
      
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        // Verify token is still valid and get user data
        const response = await apiService.getCurrentUser();
        
        if (response.success && response.user) {
          setUser(response.user);
          setIsAuthenticated(true);
        } else {
          // Token invalid, clear it
          apiService.clearAuthToken();
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        // Token invalid or expired, clear it
        apiService.clearAuthToken();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * Login with email and password
   * JWT token is automatically stored by apiService
   */
  const login = async (email: string, password: string) => {
    try {
      const response = await apiService.login({ email, password });
      
      if (response.success && response.user) {
        setUser(response.user);
        setIsAuthenticated(true);
        return response.user; // Return user for immediate redirect
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  /**
   * Sign up new user with role
   * JWT token is automatically stored by apiService
   */
  const signUp = async (
    email: string, 
    password: string, 
    displayName: string, 
    role: 'admin' | 'sales' | 'user' = 'user'
  ) => {
    try {
      const response = await apiService.signup({
        email,
        password,
        displayName,
        role
      });
      
      if (response.success && response.user) {
        setUser(response.user);
        setIsAuthenticated(true);
      } else {
        throw new Error(response.message || 'Signup failed');
      }
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  /**
   * Logout and clear JWT token
   */
  const logout = () => {
    apiService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  /**
   * Get current JWT token
   */
  const getToken = () => {
    return apiService.getAuthToken();
  };

  /**
   * Refresh user data from server
   * Useful after profile updates
   */
  const refreshUser = async () => {
    try {
      const response = await apiService.getCurrentUser();
      
      if (response.success && response.user) {
        setUser(response.user);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Refresh user error:', error);
      // If refresh fails, user might be logged out
      logout();
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      isAuthenticated, 
      login, 
      signUp, 
      logout,
      getToken,
      refreshUser
    }}>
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
