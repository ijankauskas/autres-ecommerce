import { apiClient } from "./client"
import type { Moneda, ApiResponse } from "./types"

export const currenciesApi = {
  // Get principal currency (public endpoint)
  getPrincipal: async (): Promise<ApiResponse<Moneda>> => {
    return apiClient.get<Moneda>("/ecommerce/monedas/principal")
  },
}

