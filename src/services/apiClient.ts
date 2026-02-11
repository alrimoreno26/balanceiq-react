/**
 * API Client - Base configuration for HTTP requests
 * 
 * Example structure for service layer.
 * All API calls should go through here with proper error handling.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

interface ApiError {
  message: string
  status: number
}

class ApiClient {
  private baseURL: string

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  async get<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`)
      
      if (!response.ok) {
        throw await this.handleError(response)
      }
      
      return await response.json()
    } catch (error) {
      throw this.normalizeError(error)
    }
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      if (!response.ok) {
        throw await this.handleError(response)
      }
      
      return await response.json()
    } catch (error) {
      throw this.normalizeError(error)
    }
  }

  private async handleError(response: Response): Promise<ApiError> {
    const text = await response.text()
    let message = 'An error occurred'
    
    try {
      const json = JSON.parse(text)
      message = json.message || json.error || message
    } catch {
      message = text || message
    }
    
    return {
      message,
      status: response.status,
    }
  }

  private normalizeError(error: unknown): ApiError {
    if (error && typeof error === 'object' && 'message' in error) {
      return error as ApiError
    }
    
    return {
      message: 'Network error',
      status: 0,
    }
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
