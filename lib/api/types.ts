// TypeScript types matching the ERP models

export interface Articulo {
  id: number
  codigo: string
  codigoBarras?: string | null
  descripcion: string
  descripcionCorta?: string | null
  marca?: string | null
  categoria?: string | null
  precioVenta: number
  unidadMedida: string
  imagenPrincipal?: string | null
  imagen2?: string | null
  imagen3?: string | null
  imagen4?: string | null
  imagen5?: string | null
  esDestacado: boolean
  estado: string
  createdAt: string
  updatedAt: string
}

export interface Cliente {
  id: number
  clienteNumero: number
  razonSocial: string
  nombreFantasia?: string | null
  cuit?: string | null
  condicionIva: string
  email?: string | null
  telefono?: string | null
  celular?: string | null
  domicilio?: string | null
  localidad?: string | null
  provincia?: string | null
  codigoPostal?: string | null
  estado: string
  listaPrecioId?: number | null
  createdAt: string
  updatedAt: string
}

export interface ListaPrecio {
  id: number
  nombre: string
  descripcion?: string | null
  esPrincipal: boolean
  activa: boolean
}

export interface Moneda {
  id: number
  codigo: string
  nombre: string
  simbolo: string
  cotizacion: number
}

export interface Pedido {
  id?: number
  pedidoNumero?: number
  clienteId: number | null
  items: PedidoItem[]
  subtotal: number
  iva?: number
  total: number
  estado: string
  observaciones?: string
  createdAt?: string
  updatedAt?: string
}

export interface PedidoItem {
  articuloId: number
  codigo: string
  descripcion: string
  cantidad: number
  precio: number
  subtotal: number
  imagenPrincipal?: string | null
  personalizacion?: {
    colorFondo?: string
    logo?: string
    textoPersonalizado?: string
    ancho?: number
    largo?: number
    notas?: string
  }
}

export interface AuthResponse {
  access_token: string
  cliente: Cliente
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  razonSocial: string
  nombreFantasia?: string
  cuit: string
  email: string
  password: string
  telefono?: string
  celular?: string
  domicilio?: string
  localidad?: string
  provincia?: string
  codigoPostal?: string
  condicionIva?: string
}
