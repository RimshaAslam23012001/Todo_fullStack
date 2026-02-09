import AuthService from './auth-service';

interface ApiOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: string | FormData;
}

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';
  }

  /**
   * Make an API request with automatic JWT token attachment
   */
  async request(endpoint: string, options: ApiOptions = {}): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;

    // Check if token is expired before making the request
    if (AuthService.isAuthenticated() && AuthService.isTokenExpired()) {
      console.warn('Token expired, clearing auth state');
      AuthService.logout();
      throw new Error('Session expired. Please log in again.');
    }

    // Prepare headers with content type and authorization
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add authorization header if user is authenticated
    if (AuthService.isAuthenticated()) {
      const token = AuthService.getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    const config: RequestInit = {
      method: options.method || 'GET',
      headers,
      body: options.body,
    };

    try {
      const response = await fetch(url, config);

      // Handle 401 unauthorized responses
      if (response.status === 401) {
        // Remove invalid token and redirect to login
        AuthService.removeToken();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        throw new Error('Unauthorized: Please log in again');
      }

      // Attempt to parse response as JSON
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API request error for ${url}:`, error);
      throw error;
    }
  }

  /**
   * GET request helper
   */
  async get(endpoint: string, headers?: Record<string, string>) {
    return this.request(endpoint, { method: 'GET', headers });
  }

  /**
   * POST request helper
   */
  async post(endpoint: string, data?: any, headers?: Record<string, string>) {
    return this.request(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
  }

  /**
   * PUT request helper
   */
  async put(endpoint: string, data?: any, headers?: Record<string, string>) {
    return this.request(endpoint, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
  }

  /**
   * DELETE request helper
   */
  async delete(endpoint: string, headers?: Record<string, string>) {
    return this.request(endpoint, { method: 'DELETE', headers });
  }

  /**
   * PATCH request helper
   */
  async patch(endpoint: string, data?: any, headers?: Record<string, string>) {
    return this.request(endpoint, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(data),
    });
  }
}

// Export singleton instance
export default new ApiClient();