/**
 * Frontend Analytics Service
 * Tracks user events and sends them to the backend for storage in MongoDB
 */

const ANALYTICS_API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export type EventType = 
  | 'page_view'
  | 'button_click'
  | 'form_submit'
  | 'registration_start'
  | 'registration_complete'
  | 'booking_start'
  | 'booking_complete'
  | 'booking_error'
  | 'file_upload'
  | 'payment_attempt'
  | 'login'
  | 'logout'
  | 'signup'
  | 'error'
  | 'other';

export interface AnalyticsEvent {
  userId?: string;
  email?: string;
  eventType: EventType;
  eventData?: Record<string, any>;
  page?: string;
  sessionId?: string;
}

class AnalyticsService {
  private sessionId: string;
  private eventQueue: AnalyticsEvent[] = [];
  private queueFlushInterval: number = 10000; // Flush every 10 seconds
  private isFlushScheduled: boolean = false;

  constructor() {
    // Generate or retrieve session ID
    this.sessionId = this.getOrCreateSessionId();

    // Track initial page view
    this.trackPageView();

    // Schedule periodic flush of queued events
    this.scheduleQueueFlush();

    // Track page unload to flush remaining events
    window.addEventListener('beforeunload', () => {
      this.flushQueue();
    });
  }

  /**
   * Get or create a session ID for tracking user across pages
   */
  private getOrCreateSessionId(): string {
    const sessionKey = 'ae_tech_expo_session_id';
    let sessionId = sessionStorage.getItem(sessionKey);

    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem(sessionKey, sessionId);
    }

    return sessionId;
  }

  /**
   * Get user info from localStorage (if authenticated)
   */
  private getUserInfo(): { userId?: string; email?: string } {
    try {
      const userToken = localStorage.getItem('ae_tech_expo_token');
      if (userToken) {
        // Try to decode JWT (basic approach - doesn't verify signature)
        const parts = userToken.split('.');
        if (parts.length === 3) {
          const decoded = JSON.parse(atob(parts[1]));
          return {
            userId: decoded.id || decoded.userId,
            email: decoded.email
          };
        }
      }
    } catch (error) {
      console.error('Error extracting user info from token:', error);
    }

    return {};
  }

  /**
   * Track a page view
   */
  private trackPageView(): void {
    const userInfo = this.getUserInfo();

    this.logEvent({
      ...userInfo,
      eventType: 'page_view',
      page: window.location.pathname,
      sessionId: this.sessionId,
      eventData: {
        url: window.location.href,
        referrer: document.referrer,
        title: document.title
      }
    });
  }

  /**
   * Log an analytics event (queued for batch processing)
   */
  logEvent(event: AnalyticsEvent): void {
    const userInfo = this.getUserInfo();
    const enrichedEvent: AnalyticsEvent = {
      ...event,
      userId: event.userId || userInfo.userId,
      email: event.email || userInfo.email,
      page: event.page || window.location.pathname,
      sessionId: event.sessionId || this.sessionId
    };

    // Add to queue
    this.eventQueue.push(enrichedEvent);

    // Flush if queue is large
    if (this.eventQueue.length >= 10) {
      this.flushQueue();
    }
  }

  /**
   * Track a button click
   */
  trackButtonClick(buttonId: string, buttonLabel?: string): void {
    this.logEvent({
      eventType: 'button_click',
      eventData: {
        buttonId,
        buttonLabel
      }
    });
  }

  /**
   * Track form submission
   */
  trackFormSubmit(formId: string, formName?: string): void {
    this.logEvent({
      eventType: 'form_submit',
      eventData: {
        formId,
        formName
      }
    });
  }

  /**
   * Track registration start
   */
  trackRegistrationStart(): void {
    this.logEvent({
      eventType: 'registration_start',
      eventData: {
        timestamp: Date.now()
      }
    });
  }

  /**
   * Track registration complete
   */
  trackRegistrationComplete(registrationData?: Record<string, any>): void {
    this.logEvent({
      eventType: 'registration_complete',
      eventData: {
        timestamp: Date.now(),
        ...registrationData
      }
    });
  }

  /**
   * Track booking start
   */
  trackBookingStart(): void {
    this.logEvent({
      eventType: 'booking_start',
      eventData: {
        timestamp: Date.now()
      }
    });
  }

  /**
   * Track booking complete
   */
  trackBookingComplete(bookingData?: Record<string, any>): void {
    this.logEvent({
      eventType: 'booking_complete',
      eventData: {
        timestamp: Date.now(),
        ...bookingData
      }
    });
  }

  /**
   * Track booking error
   */
  trackBookingError(error: string, errorDetails?: Record<string, any>): void {
    this.logEvent({
      eventType: 'booking_error',
      eventData: {
        error,
        timestamp: Date.now(),
        ...errorDetails
      }
    });
  }

  /**
   * Track file upload
   */
  trackFileUpload(fileName: string, fileSize: number, fileType: string): void {
    this.logEvent({
      eventType: 'file_upload',
      eventData: {
        fileName,
        fileSize,
        fileType,
        timestamp: Date.now()
      }
    });
  }

  /**
   * Track payment attempt
   */
  trackPaymentAttempt(amount: number, currency: string = 'INR'): void {
    this.logEvent({
      eventType: 'payment_attempt',
      eventData: {
        amount,
        currency,
        timestamp: Date.now()
      }
    });
  }

  /**
   * Track user login
   */
  trackLogin(userId: string, email: string): void {
    this.logEvent({
      eventType: 'login',
      userId,
      email,
      eventData: {
        timestamp: Date.now()
      }
    });
  }

  /**
   * Track user logout
   */
  trackLogout(): void {
    this.logEvent({
      eventType: 'logout',
      eventData: {
        timestamp: Date.now()
      }
    });
  }

  /**
   * Track user signup
   */
  trackSignup(userId: string, email: string): void {
    this.logEvent({
      eventType: 'signup',
      userId,
      email,
      eventData: {
        timestamp: Date.now()
      }
    });
  }

  /**
   * Track an error
   */
  trackError(errorMessage: string, errorStack?: string): void {
    this.logEvent({
      eventType: 'error',
      eventData: {
        error: errorMessage,
        stack: errorStack,
        timestamp: Date.now()
      }
    });
  }

  /**
   * Schedule automatic queue flush
   */
  private scheduleQueueFlush(): void {
    if (!this.isFlushScheduled) {
      setInterval(() => {
        if (this.eventQueue.length > 0) {
          this.flushQueue();
        }
      }, this.queueFlushInterval);

      this.isFlushScheduled = true;
    }
  }

  /**
   * Flush queued events to backend
   */
  async flushQueue(): Promise<void> {
    if (this.eventQueue.length === 0) return;

    const events = [...this.eventQueue];
    this.eventQueue = [];

    try {
      const response = await fetch(`${ANALYTICS_API_BASE}/analytics/batch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ events })
      });

      if (!response.ok) {
        console.warn('Failed to flush analytics events:', response.statusText);
        // Re-add events to queue if flush failed
        this.eventQueue = [...events, ...this.eventQueue];
      }
    } catch (error) {
      console.warn('Error flushing analytics events:', error);
      // Re-add events to queue if request failed (network error, etc.)
      this.eventQueue = [...events, ...this.eventQueue];
    }
  }

  /**
   * Get session ID
   */
  getSessionId(): string {
    return this.sessionId;
  }

  /**
   * Clear session ID (for logout)
   */
  clearSession(): void {
    sessionStorage.removeItem('ae_tech_expo_session_id');
    this.sessionId = this.getOrCreateSessionId();
  }
}

// Create singleton instance
export const analyticsService = new AnalyticsService();
