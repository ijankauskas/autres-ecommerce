"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/context/auth-context"
import { ordersApi } from "@/lib/api/orders"
import type { Pedido } from "@/lib/api/types"
import { Package, Calendar, User } from "lucide-react"
import Link from "next/link"

export default function MisPedidosPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, authLoading, router])

  useEffect(() => {
    if (isAuthenticated) {
      const loadOrders = async () => {
        const response = await ordersApi.getMyOrders()
        if (response.data) {
          setPedidos(response.data)
        }
        setIsLoading(false)
      }
      loadOrders()
    }
  }, [isAuthenticated])

  const getEstadoBadge = (estado: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      PENDIENTE: "secondary",
      CONFIRMADO: "default",
      ENVIADO: "default",
      ENTREGADO: "default",
      CANCELADO: "destructive",
    }
    return <Badge variant={variants[estado] || "default"}>{estado}</Badge>
  }

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/4" />
            <div className="h-32 bg-muted rounded" />
            <div className="h-32 bg-muted rounded" />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mis Pedidos</h1>
          <p className="text-muted-foreground">Historial de pedidos realizados</p>
        </div>

        {pedidos.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No tienes pedidos aún</h3>
              <p className="text-muted-foreground mb-4">Comienza a explorar nuestro catálogo</p>
              <Button asChild>
                <Link href="/productos">Ver Productos</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {pedidos.map((pedido) => (
              <Card key={pedido.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Pedido #{pedido.id}
                        {getEstadoBadge(pedido.estado)}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(pedido.createdAt || "").toLocaleDateString("es-AR")}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {pedido.datosContacto.nombre}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">${pedido.total.toLocaleString("es-AR")}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-semibold text-sm">Productos:</p>
                    {pedido.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm py-2 border-b last:border-0">
                        <div>
                          <p className="font-medium">{item.nombre}</p>
                          {item.personalizacion && <p className="text-xs text-muted-foreground">Personalizado</p>}
                        </div>
                        <div className="text-right">
                          <p>
                            {item.cantidad} x ${item.precio.toLocaleString("es-AR")}
                          </p>
                          <p className="font-semibold">${item.subtotal.toLocaleString("es-AR")}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
