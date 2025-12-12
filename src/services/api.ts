// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface RegistrationData {
  name: string;
  designation: string;
  organization: string;
  email: string;
  phone: string;
  interestedIn: 'vendor-stall' | 'award' | 'academic-showcase' | 'vip-visitor-pass';
}

export interface StallBookingData {
  userId?: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  stallType: string;
  stallSize: string;
  requestedLocation?: string;
  specialRequirements?: string;
  paymentAmount: number;
  paymentTransactionId?: string;
  paymentReceiptUrl?: string;
  paymentStatus?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  count?: number;
  token?: string;
  user?: any;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  displayName: string;
  role?: 'user' | 'sales' | 'admin';
  metadata?: Record<string, any>;
}

class ApiService {
  private baseUrl: string;
  private tokenKey = 'ae_tech_expo_token';

  constructor() {
    // Ensure baseUrl ends with /api
    let url = API_BASE_URL;
    if (!url.endsWith('/api')) {
      url = `${url}/api`;
    }
    this.baseUrl = url;
  }

  private buildUrl(endpoint: string): string {
    return `${this.baseUrl}${endpoint}`;
  }

  /**
   * Get auth token from localStorage
   */
  getAuthToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  /**
   * Set auth token in localStorage
   */
  setAuthToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  /**
   * Remove auth token from localStorage
   */
  clearAuthToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  /**
   * Build headers with authentication if available
   */
  private buildHeaders(includeAuth: boolean = false): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (includeAuth) {
      const token = this.getAuthToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  // ==================== Authentication APIs ====================

  /**
   * Login user with email and password
   * Returns JWT token and user info
   */
  async login(credentials: LoginCredentials): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/auth/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Login failed');
      }

      // Store token if provided
      if (result.token) {
        this.setAuthToken(result.token);
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  /**
   * Signup new user
   * Returns JWT token and user info
   */
  async signup(data: SignupData): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/auth/signup'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Signup failed');
      }

      // Store token if provided
      if (result.token) {
        this.setAuthToken(result.token);
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  /**
   * Get current user info
   * Requires authentication
   */
  async getCurrentUser(): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/auth/me'), {
        method: 'GET',
        headers: this.buildHeaders(true),
      });

      const result = await response.json();

      if (!response.ok) {
        // Clear token if unauthorized
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
        }
        throw new Error(result.message || 'Failed to fetch user');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  /**
   * Update current user profile
   * Requires authentication
   */
  async updateProfile(updates: { displayName?: string; metadata?: Record<string, any> }): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/auth/me'), {
        method: 'PUT',
        headers: this.buildHeaders(true),
        body: JSON.stringify(updates),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to update profile');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  /**
   * Change user password
   * Requires authentication
   */
  async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/auth/change-password'), {
        method: 'POST',
        headers: this.buildHeaders(true),
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to change password');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  /**
   * Verify JWT token
   */
  async verifyToken(token: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/auth/verify-token'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });

      const result = await response.json();

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  /**
   * Logout user (clear token)
   */
  logout(): void {
    this.clearAuthToken();
  }

  // ==================== Registration & Booking APIs ====================

  async submitRegistration(data: RegistrationData): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/registration'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Registration failed');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async getAllRegistrations(): Promise<ApiResponse<any[]>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl('/registration'), {
        method: 'GET',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to fetch registrations');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async checkHealth(): Promise<ApiResponse<any>> {
    try {
      const healthUrl = this.baseUrl.replace('/api', '') + '/api/health';
      const response = await fetch(healthUrl, {
        method: 'GET',
      });

      return await response.json();
    } catch (error) {
      throw new Error('Unable to connect to server');
    }
  }

  // Stall Booking APIs
  async submitStallBooking(data: StallBookingData): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/stall-booking'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Stall booking submission failed');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async getAllStallBookings(filters?: { status?: string; approval?: string }): Promise<ApiResponse<any[]>> {
    try {
      const queryParams = new URLSearchParams();
      if (filters?.status) queryParams.append('status', filters.status);
      if (filters?.approval) queryParams.append('approval', filters.approval);

      const url = queryParams.toString() 
        ? `${this.buildUrl('/stall-booking')}?${queryParams.toString()}`
        : this.buildUrl('/stall-booking');

      // Check if token exists
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(url, {
        method: 'GET',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        // If token is invalid (401/403), clear it and suggest re-login
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to fetch stall bookings');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async getStallBookingById(id: string): Promise<ApiResponse<any>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl(`/stall-booking/${id}`), {
        method: 'GET',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to fetch stall booking');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async updateStallBookingSales(id: string, updates: Partial<{
    salesStatus: string;
    salesContact: string;
    salesNotes: string;
    assignedStallNumber: string;
    paymentStatus: string;
  }>): Promise<ApiResponse<any>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl(`/stall-booking/${id}/sales`), {
        method: 'PUT',
        headers: this.buildHeaders(true), // Protected route - requires auth
        body: JSON.stringify(updates),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to update stall booking');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async updateStallBookingAdmin(id: string, updates: Partial<{
    adminApprovalStatus: string;
    adminNotes: string;
    stallNumber: string;
  }>): Promise<ApiResponse<any>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl(`/stall-booking/${id}/admin`), {
        method: 'PUT',
        headers: this.buildHeaders(true), // Protected route - requires auth
        body: JSON.stringify(updates),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to update stall booking');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async getMyStallBookings(): Promise<ApiResponse<any[]>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl('/stall-booking/my-bookings'), {
        method: 'GET',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to fetch your bookings');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async deleteStallBooking(id: string): Promise<ApiResponse<any>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl(`/stall-booking/${id}`), {
        method: 'DELETE',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to delete stall booking');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async getStallBookingStats(): Promise<ApiResponse<any>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl('/stall-booking/stats/summary'), {
        method: 'GET',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to fetch booking stats');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async deleteRegistration(id: string): Promise<ApiResponse<any>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl(`/registration/${id}`), {
        method: 'DELETE',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to delete registration');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  async updateStallBooking(id: string, updates: Partial<{
    paymentStatus: string;
    adminApprovalStatus: string;
    adminNotes: string;
    stallNumber: string;
  }>): Promise<ApiResponse<any>> {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(this.buildUrl(`/stall-booking/${id}/admin`), {
        method: 'PUT',
        headers: this.buildHeaders(true), // Protected route - requires auth
        body: JSON.stringify(updates),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to update stall booking');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }

  // ==================== Analytics APIs ====================

  async logAnalyticsEvent(event: {
    userId?: string;
    email?: string;
    eventType: string;
    eventData?: Record<string, any>;
    page?: string;
    sessionId?: string;
  }): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(this.buildUrl('/analytics/event'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      });

      // Don't throw error even if analytics fails - it's non-critical
      if (!response.ok) {
        console.warn('Failed to log analytics event:', response.statusText);
      }

      return { success: true, message: 'Event logged' };
    } catch (error) {
      // Silently fail for analytics
      console.warn('Error logging analytics event:', error);
      return { success: true, message: 'Event logged offline' };
    }
  }

  async getAnalyticsStats(filters?: {
    startDate?: string;
    endDate?: string;
    eventType?: string;
    page?: string;
  }): Promise<ApiResponse<any>> {
    try {
      const queryParams = new URLSearchParams();
      if (filters?.startDate) queryParams.append('startDate', filters.startDate);
      if (filters?.endDate) queryParams.append('endDate', filters.endDate);
      if (filters?.eventType) queryParams.append('eventType', filters.eventType);
      if (filters?.page) queryParams.append('page', filters.page);

      const url = queryParams.toString()
        ? `${this.buildUrl('/analytics/stats')}?${queryParams.toString()}`
        : this.buildUrl('/analytics/stats');

      const token = this.getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(url, {
        method: 'GET',
        headers: this.buildHeaders(true), // Protected route - requires auth
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          this.clearAuthToken();
          throw new Error('Session expired. Please log in again.');
        }
        throw new Error(result.message || 'Failed to fetch analytics stats');
      }

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Network error. Please try again.');
    }
  }
}

export const apiService = new ApiService();
