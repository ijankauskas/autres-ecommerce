import { apiClient } from "./client"
import type { Articulo, ApiResponse } from "./types"

export interface ArticulosQueryParams {
  page?: number
  limit?: number
  search?: string
  categoria?: string
  sort?: string
  order?: "asc" | "desc"
  groupByCategory?: boolean
}

export interface ArticulosResponse {
  data: Articulo[]
  pagination?: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
  categorias?: Array<{
    categoria: string
    cantidad: number
  }>
}

export const productsApi = {
  // Get all active products (public endpoint)
  getAll: async (params?: ArticulosQueryParams): Promise<ApiResponse<ArticulosResponse>> => {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.append("page", params.page.toString())
    if (params?.limit) queryParams.append("limit", params.limit.toString())
    if (params?.search) queryParams.append("search", params.search)
    if (params?.categoria) queryParams.append("categoria", params.categoria)
    if (params?.sort) queryParams.append("sort", params.sort)
    if (params?.order) queryParams.append("order", params.order)
    if (params?.groupByCategory) queryParams.append("groupByCategory", "true")

    const queryString = queryParams.toString()
    const endpoint = `/articulos/public/todos${queryString ? `?${queryString}` : ""}`
    
    const response = await apiClient.get<ArticulosResponse>(endpoint)
    return response
  },

  // Get featured products
  getFeatured: async (limit: number = 6): Promise<ApiResponse<ArticulosResponse>> => {
    const response = await productsApi.getAll({ 
      limit, 
      groupByCategory: false 
    })
    if (response.data) {
      // Filter featured products on client side
      response.data.data = response.data.data.filter((p) => p.esDestacado)
    }
    return response
  },

  // Get products by category
  getByCategory: async (category: string, params?: ArticulosQueryParams): Promise<ApiResponse<ArticulosResponse>> => {
    return productsApi.getAll({ ...params, categoria: category })
  },

  // Get product by ID (public endpoint)
  getById: async (id: number): Promise<ApiResponse<Articulo>> => {
    return apiClient.get<Articulo>(`/articulos/public/${id}`)
  },

  // Search products
  search: async (query: string, params?: ArticulosQueryParams): Promise<ApiResponse<ArticulosResponse>> => {
    return productsApi.getAll({ ...params, search: query })
  },
}
