import { apiClient } from "./client"
import type { ListaPrecio, ApiResponse } from "./types"

export const priceListsApi = {
  // Get principal price list (public endpoint)
  getPrincipal: async (): Promise<ApiResponse<ListaPrecio>> => {
    return apiClient.get<ListaPrecio>("/ecommerce/listas-precios/principal")
  },

  // Get price list by ID (public endpoint)
  getById: async (id: number): Promise<ApiResponse<ListaPrecio>> => {
    return apiClient.get<ListaPrecio>(`/ecommerce/listas-precios/${id}`)
  },
}

