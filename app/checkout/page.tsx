"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart } from "@/lib/context/cart-context"
import { useAuth } from "@/lib/context/auth-context"
import { ordersApi } from "@/lib/api/orders"
import { CheckCircle2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function CheckoutPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { items, getTotal, clearCart } = useCart()
  const { cliente, isAuthenticated } = useAuth()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderId, setOrderId] = useState<number | null>(null)

  // Contact form
  const [nombre, setNombre] = useState(cliente?.razonSocial || "")
  const [email, setEmail] = useState(cliente?.email || "")
  const [telefono, setTelefono] = useState(cliente?.telefono || cliente?.celular || "")
  const [empresa, setEmpresa] = useState(cliente?.nombreFantasia || "")

  // Shipping form
  const [direccion, setDireccion] = useState(cliente?.domicilio || "")
  const [localidad, setLocalidad] = useState(cliente?.localidad || "")
  const [provincia, setProvincia] = useState(cliente?.provincia || "")
  const [codigoPostal, setCodigoPostal] = useState(cliente?.codigoPostal || "")

  // Form validation errors
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Additional notes
  const [notas, setNotas] = useState("")

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio"
    }

    if (!email.trim()) {
      newErrors.email = "El email es obligatorio"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "El email no es válido"
    }

    if (!telefono.trim()) {
      newErrors.telefono = "El teléfono es obligatorio"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: "Error de validación",
        description: "Por favor complete correctamente todos los campos obligatorios",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await ordersApi.create(items, notas || undefined)

      if (response.data && response.data.id) {
        setOrderId(response.data.id)
        setOrderComplete(true)
        clearCart()
        toast({
          title: "Pedido recibido",
          description: "Nos pondremos en contacto a la brevedad",
        })
      } else {
        throw new Error("No se pudo crear el pedido")
      }
    } catch (error) {
      console.error("[v0] Order error:", error)
      toast({
        title: "Error",
        description: "No se pudo procesar el pedido. Intente nuevamente.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12">
          <Breadcrumbs
            items={[
              { label: "Productos", href: "/productos" },
              { label: "Carrito", href: "/carrito" },
              { label: "Checkout" },
            ]}
            className="mb-6"
          />
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="text-6xl mb-4">🛒</div>
            <h1 className="text-3xl font-bold">No hay productos en el carrito</h1>
            <p className="text-muted-foreground text-lg">
              Agrega productos al carrito antes de finalizar tu pedido
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button asChild size="lg">
                <Link href="/productos">Explorar Productos</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/carrito">Ver Carrito</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12">
          <Breadcrumbs
            items={[
              { label: "Productos", href: "/productos" },
              { label: "Pedido Completado" },
            ]}
            className="mb-6"
          />
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto animate-in fade-in zoom-in duration-500">
              <CheckCircle2 className="h-14 w-14 text-primary" />
            </div>
            <h1 className="text-3xl font-bold animate-in fade-in slide-in-from-bottom-4 duration-500">
              ¡Pedido Recibido!
            </h1>
            <p className="text-lg text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700">
              Tu pedido <span className="font-semibold text-foreground">#{orderId}</span> ha sido recibido correctamente.
              Nos pondremos en contacto a la brevedad para confirmar los detalles y coordinar el pago y envío.
            </p>
            <div className="bg-secondary/50 p-6 rounded-lg text-left space-y-2">
              <h3 className="font-semibold mb-2">Próximos pasos:</h3>
              <p className="text-sm">1. Revisaremos tu pedido y confirmaremos disponibilidad</p>
              <p className="text-sm">2. Te enviaremos la cotización final por email</p>
              <p className="text-sm">3. Una vez confirmado, coordinaremos el pago y envío</p>
            </div>
            <div className="flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/productos">Seguir Comprando</Link>
              </Button>
              {isAuthenticated && (
                <Button asChild variant="outline" size="lg">
                  <Link href="/mis-pedidos">Ver Mis Pedidos</Link>
                </Button>
              )}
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
            { label: "Carrito", href: "/carrito" },
            { label: "Checkout" },
          ]}
          className="mb-6"
        />
        <h1 className="text-3xl font-bold mb-8">Finalizar Pedido</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Datos de Contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">
                        Nombre / Razón Social <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="nombre"
                        value={nombre}
                        onChange={(e) => {
                          setNombre(e.target.value)
                          if (errors.nombre) setErrors({ ...errors, nombre: "" })
                        }}
                        required
                        placeholder="Juan Pérez"
                        className={errors.nombre ? "border-destructive" : ""}
                      />
                      {errors.nombre && (
                        <p className="text-sm text-destructive mt-1">{errors.nombre}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="empresa">Nombre de Fantasía</Label>
                      <Input
                        id="empresa"
                        value={empresa}
                        onChange={(e) => setEmpresa(e.target.value)}
                        placeholder="Mi Empresa SA"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (errors.email) setErrors({ ...errors, email: "" })
                        }}
                        required
                        placeholder="ejemplo@email.com"
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive mt-1">{errors.email}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">
                        Teléfono <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="telefono"
                        type="tel"
                        value={telefono}
                        onChange={(e) => {
                          setTelefono(e.target.value)
                          if (errors.telefono) setErrors({ ...errors, telefono: "" })
                        }}
                        required
                        placeholder="11 1234-5678"
                        className={errors.telefono ? "border-destructive" : ""}
                      />
                      {errors.telefono && (
                        <p className="text-sm text-destructive mt-1">{errors.telefono}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Datos de Envío (Opcional)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="direccion">Dirección</Label>
                    <Input
                      id="direccion"
                      value={direccion}
                      onChange={(e) => setDireccion(e.target.value)}
                      placeholder="Calle 123"
                    />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="localidad">Localidad</Label>
                      <Input
                        id="localidad"
                        value={localidad}
                        onChange={(e) => setLocalidad(e.target.value)}
                        placeholder="San Martín"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="provincia">Provincia</Label>
                      <Input
                        id="provincia"
                        value={provincia}
                        onChange={(e) => setProvincia(e.target.value)}
                        placeholder="Buenos Aires"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="codigoPostal">Código Postal</Label>
                      <Input
                        id="codigoPostal"
                        value={codigoPostal}
                        onChange={(e) => setCodigoPostal(e.target.value)}
                        placeholder="1650"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Notes */}
              <Card>
                <CardHeader>
                  <CardTitle>Notas Adicionales</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    id="notas"
                    value={notas}
                    onChange={(e) => setNotas(e.target.value)}
                    placeholder="Información adicional sobre tu pedido, preferencias de entrega, etc."
                    rows={4}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Resumen del Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm py-1">
                        <span className="flex-1 truncate mr-2">
                          {item.descripcion} <span className="text-muted-foreground">x{item.cantidad}</span>
                        </span>
                        <span className="font-medium whitespace-nowrap">
                          ${Number(item.subtotal).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span className="font-medium">${getTotal().toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>IVA (21%)</span>
                      <span className="font-medium">${(getTotal() * 0.21).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Envío</span>
                      <span>A coordinar</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t-2 flex justify-between items-baseline">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      ${(getTotal() * 1.21).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <Button type="submit" size="lg" className="w-full mt-4" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        Procesando...
                      </span>
                    ) : (
                      "Enviar Pedido"
                    )}
                  </Button>

                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>• Recibirás una cotización por email</p>
                    <p>• El pago se coordina después de confirmar</p>
                    <p>• Métodos: Transferencia bancaria</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  )
}
