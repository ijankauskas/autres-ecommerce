import { apiClient } from "./client"
import type { Pedido, PedidoItem, ApiResponse } from "./types"
import { currenciesApi } from "./currencies"

export interface CreatePedidoDto {
  clienteId: number
  monedaId: number
  subtotal: number
  iva: number
  total: number
  observacionesExternas?: string
  listaPrecioId?: number
  detalles: Array<{
    articuloId?: number
    descripcion: string
    cantidad: number
    precioUnitario: number
    subtotal: number
    observaciones?: string
  }>
}

export const ordersApi = {
  // Create a new order
  create: async (items: PedidoItem[], observaciones?: string): Promise<ApiResponse<Pedido>> => {
    // Get principal currency
    const currencyResponse = await currenciesApi.getPrincipal()
    if (!currencyResponse.data) {
      throw new Error("No se pudo obtener la moneda principal")
    }

    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0)
    const iva = subtotal * 0.21 // 21% IVA
    const total = subtotal + iva

    // Transform items to detalles format
    const detalles = items.map((item) => ({
      articuloId: item.articuloId,
      descripcion: item.descripcion,
      cantidad: item.cantidad,
      precioUnitario: item.precio,
      subtotal: item.subtotal,
      observaciones: item.personalizacion
        ? JSON.stringify({
            colorFondo: item.personalizacion.colorFondo,
            logo: item.personalizacion.logo,
            textoPersonalizado: item.personalizacion.textoPersonalizado,
            ancho: item.personalizacion.ancho,
            largo: item.personalizacion.largo,
            notas: item.personalizacion.notas,
          })
        : undefined,
    }))

    // Get clienteId from auth context (will be set by the component)
    const clienteId = typeof window !== "undefined" 
      ? JSON.parse(localStorage.getItem("client-user") || "{}")?.id 
      : null

    if (!clienteId) {
      throw new Error("Debe estar autenticado para crear un pedido")
    }

    const pedidoDto: CreatePedidoDto = {
      clienteId,
      monedaId: currencyResponse.data.id,
      subtotal,
      iva,
      total,
      observacionesExternas: observaciones,
      detalles,
    }

    return apiClient.post<Pedido>("/ecommerce/pedidos", pedidoDto)
  },

  // Get my orders
  getMyOrders: async (): Promise<ApiResponse<Pedido[]>> => {
    return apiClient.get<Pedido[]>("/ecommerce/pedidos/my")
  },

  // Get order by ID
  getById: async (id: number): Promise<ApiResponse<Pedido>> => {
    return apiClient.get<Pedido>(`/ecommerce/pedidos/${id}`)
  },
}
