"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/lib/context/cart-context"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12">
          <Breadcrumbs
            items={[
              { label: "Productos", href: "/productos" },
              { label: "Carrito" },
            ]}
            className="mb-6"
          />
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="flex justify-center">
              <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground" />
              </div>
            </div>
            <h1 className="text-3xl font-bold">Tu carrito está vacío</h1>
            <p className="text-muted-foreground text-lg">
              Agrega productos para continuar con tu pedido
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button asChild size="lg">
                <Link href="/productos">Explorar Productos</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/">Volver al Inicio</Link>
              </Button>
            </div>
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
        <Breadcrumbs
          items={[
            { label: "Productos", href: "/productos" },
            { label: "Carrito" },
          ]}
          className="mb-6"
        />
        <h1 className="text-3xl font-bold mb-8">Carrito de Compras</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={`${item.articuloId}-${JSON.stringify(item.personalizacion)}`}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <Link href={`/producto/${item.articuloId}`} className="w-24 h-24 relative rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {item.imagenPrincipal ? (
                        <Image
                          src={item.imagenPrincipal}
                          alt={item.descripcion}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <Image
                          src="/placeholder.svg?height=96&width=96&query=adhesive+tape"
                          alt={item.descripcion}
                          fill
                          className="object-cover"
                        />
                      )}
                    </Link>

                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link href={`/producto/${item.articuloId}`}>
                            <h3 className="font-semibold hover:text-primary transition-colors">{item.descripcion}</h3>
                          </Link>
                          <p className="text-sm text-muted-foreground">Código: {item.codigo}</p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => removeItem(item.articuloId)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>

                      {/* Customization details */}
                      {item.personalizacion && (
                        <div className="text-sm space-y-1 p-2 bg-secondary/50 rounded">
                          <p className="font-medium">Personalización:</p>
                          {item.personalizacion.colorFondo && (
                            <p className="text-muted-foreground">Color: {item.personalizacion.colorFondo}</p>
                          )}
                          {item.personalizacion.textoPersonalizado && (
                            <p className="text-muted-foreground">Texto: {item.personalizacion.textoPersonalizado}</p>
                          )}
                          {item.personalizacion.logo && (
                            <p className="text-muted-foreground">Logo: {item.personalizacion.logo}</p>
                          )}
                          {item.personalizacion.ancho && item.personalizacion.largo && (
                            <p className="text-muted-foreground">
                              Medidas: {item.personalizacion.ancho}mm x {item.personalizacion.largo}m
                            </p>
                          )}
                          {item.personalizacion.notas && (
                            <p className="text-muted-foreground">Notas: {item.personalizacion.notas}</p>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 bg-transparent"
                            onClick={() => updateQuantity(item.articuloId, Math.max(1, item.cantidad - 1))}
                            disabled={item.cantidad <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-12 text-center font-medium">{item.cantidad}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 bg-transparent"
                            onClick={() => updateQuantity(item.articuloId, item.cantidad + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">${Number(item.precio).toLocaleString("es-AR")} c/u</p>
                          <p className="text-lg font-bold text-primary">${Number(item.subtotal).toLocaleString("es-AR")}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-2">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-xl font-bold border-b pb-3">Resumen del Pedido</h2>

                <div className="space-y-2 py-4 border-y">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal ({items.reduce((acc, item) => acc + item.cantidad, 0)} {items.reduce((acc, item) => acc + item.cantidad, 0) === 1 ? "item" : "items"})</span>
                    <span className="font-medium">${getTotal().toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>IVA (21%)</span>
                    <span className="font-medium">${(getTotal() * 0.21).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Envío</span>
                    <span>A calcular</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-2 border-t-2">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ${(getTotal() * 1.21).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>

                <Button asChild size="lg" className="w-full mt-4">
                  <Link href="/checkout">Continuar con el Pedido</Link>
                </Button>

                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/productos">Seguir Comprando</Link>
                </Button>

                <div className="text-xs text-muted-foreground pt-4 space-y-2">
                  <p>• El precio final se confirmará al procesar el pedido</p>
                  <p>• Productos personalizados pueden requerir tiempo adicional</p>
                  <p>• Envío a coordinar según destino</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
