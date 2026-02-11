/**
 * AuthService - Authentication API calls
 * 
 * Handles login, token refresh, and user profile operations
 */

import { apiPublic, api } from "../../services/api";
import type { User } from "../../types/user.types";

export interface LoginRequest {
  email: string;
  password: string;
  captcha: boolean;
}

export interface LoginApiResponse {
  token: string;
  refreshToken: string;
  id: number;
  email: string;
  name: string;
  phone: string;
  cpf: string;
  totalCommissionReceivable: number;
  enabled: boolean;
  hasRating: boolean;
  created: string;
  identificationState: string | null;
  role: User['role'];
  confirmedEmail: boolean;
  confirmedPhone: boolean;
  completedQuestionnaire: boolean;
  address: User['address'];
  image: string | null;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RefreshResponse {
  accessToken: string;
  refreshToken?: string;
}

export const AuthService = {
  /**
   * Login user with email and password
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await apiPublic.post<LoginApiResponse>("/auth/login", {
      email,
      password,
      captcha: true,
    });
    
    // Map API response to our internal format
    const data = response.data;
    return {
      accessToken: data.token,
      refreshToken: data.refreshToken,
      user: {
        id: data.id,
        email: data.email,
        name: data.name,
        phone: data.phone,
        cpf: data.cpf,
        totalCommissionReceivable: data.totalCommissionReceivable,
        enabled: data.enabled,
        hasRating: data.hasRating,
        created: data.created,
        identificationState: data.identificationState,
        role: data.role,
        confirmedEmail: data.confirmedEmail,
        confirmedPhone: data.confirmedPhone,
        completedQuestionnaire: data.completedQuestionnaire,
        address: data.address,
        image: data.image,
      },
    };
  },

  /**
   * Refresh access token using refresh token
   */
  async refresh(refreshToken: string): Promise<RefreshResponse> {
    const response = await apiPublic.post<RefreshResponse>("/auth/refresh", {
      refreshToken,
    });
    return response.data;
  },

  /**
   * Get user profile from server
   */
  async getProfile(): Promise<User> {
    const response = await api.get<LoginApiResponse>("/user/client/profile");
    const data = response.data;
    
    // Map API response to User type
    return {
      id: data.id,
      email: data.email,
      name: data.name,
      phone: data.phone,
      cpf: data.cpf,
      totalCommissionReceivable: data.totalCommissionReceivable,
      enabled: data.enabled,
      hasRating: data.hasRating,
      created: data.created,
      identificationState: data.identificationState,
      role: data.role,
      confirmedEmail: data.confirmedEmail,
      confirmedPhone: data.confirmedPhone,
      completedQuestionnaire: data.completedQuestionnaire,
      address: data.address,
      image: data.image,
    };
  },

  /**
   * Logout user (optional server call if needed)
   */
  async logout(): Promise<void> {
    // If API has logout endpoint:
    // await api.post("/auth/logout");
  },
};
