import { apiClient } from "./client"
import type { AuthResponse, LoginCredentials, RegisterData, Cliente, ApiResponse } from "./types"

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiClient.post<AuthResponse>("/ecommerce/clientes/login", credentials)
    if (response.data && response.data.access_token) {
      apiClient.setToken(response.data.access_token)
    }
    return response
  },

  register: async (data: RegisterData): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiClient.post<AuthResponse>("/ecommerce/clientes/register", data)
    if (response.data && response.data.access_token) {
      apiClient.setToken(response.data.access_token)
    }
    return response
  },

  getCurrentUser: async (): Promise<ApiResponse<Cliente>> => {
    return apiClient.get<Cliente>("/ecommerce/clientes/profile")
  },

  updateProfile: async (data: Partial<RegisterData>): Promise<ApiResponse<Cliente>> => {
    return apiClient.patch<Cliente>("/ecommerce/clientes/profile", data)
  },

  logout: () => {
    apiClient.setToken(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem("client-user")
    }
  },
}
