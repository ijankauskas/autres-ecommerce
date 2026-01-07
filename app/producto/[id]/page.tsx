"use client"

import type React from "react"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { productsApi } from "@/lib/api/products"
import { useCart } from "@/lib/context/cart-context"
import { useAuth } from "@/lib/context/auth-context"
import type { Articulo } from "@/lib/api/types"
import { Minus, Plus, ShoppingCart, CheckCircle2, Upload } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { toast } = useToast()
  const { addItem } = useCart()
  const { cliente } = useAuth()

  const [product, setProduct] = useState<Articulo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [cantidad, setCantidad] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  // Customization options
  const [colorFondo, setColorFondo] = useState("")
  const [textoPersonalizado, setTextoPersonalizado] = useState("")
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [anchoPersonalizado, setAnchoPersonalizado] = useState<number | null>(null)
  const [largoPersonalizado, setLargoPersonalizado] = useState<number | null>(null)
  const [notasPersonalizacion, setNotasPersonalizacion] = useState("")

  useEffect(() => {
    const loadProduct = async () => {
      const productId = Number.parseInt(resolvedParams.id)
      const response = await productsApi.getById(productId)

      if (response.data) {
        setProduct(response.data)
      } else {
        toast({
          title: "Error",
          description: "No se pudo cargar el producto",
          variant: "destructive",
        })
      }
      setIsLoading(false)
    }

    loadProduct()
  }, [resolvedParams.id, toast])

  const handleAddToCart = () => {
    if (!product) return

    const hasCustomization =
      colorFondo || textoPersonalizado || logoFile || anchoPersonalizado || largoPersonalizado || notasPersonalizacion

    // Add to cart with customization if applicable
    addItem({
      articuloId: product.id,
      codigo: product.codigo,
      descripcion: product.descripcion,
      cantidad,
      precio: Number(product.precioVenta),
      subtotal: Number(product.precioVenta) * cantidad,
      imagenPrincipal: product.imagenPrincipal,
      personalizacion: hasCustomization
        ? {
            colorFondo: colorFondo || undefined,
            textoPersonalizado: textoPersonalizado || undefined,
            logo: logoFile?.name || undefined,
            ancho: anchoPersonalizado || undefined,
            largo: largoPersonalizado || undefined,
            notas: notasPersonalizacion || undefined,
          }
        : undefined,
    })

    toast({
      title: "✓ Producto agregado",
      description: `${cantidad} unidad(es) de ${product.descripcion} agregadas al carrito`,
    })

    // Reset customization after adding
    setColorFondo("")
    setTextoPersonalizado("")
    setLogoFile(null)
    setAnchoPersonalizado(null)
    setLargoPersonalizado(null)
    setNotasPersonalizacion("")
    setCantidad(1)
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-8">
          <div className="animate-pulse">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-muted rounded-lg" />
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2" />
                <div className="h-12 bg-muted rounded w-1/4" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
            <Button onClick={() => router.push("/productos")}>Ver Catálogo</Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Build images array from available image fields
  const images: (string | null)[] = []
  if (product.imagenPrincipal) images.push(product.imagenPrincipal)
  if (product.imagen2) images.push(product.imagen2)
  if (product.imagen3) images.push(product.imagen3)
  if (product.imagen4) images.push(product.imagen4)
  if (product.imagen5) images.push(product.imagen5)
  
  // Fallback to placeholder if no images
  if (images.length === 0) {
    images.push(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        <Breadcrumbs
          items={[
            { label: "Productos", href: "/productos" },
            { label: product?.descripcion || "Producto" },
          ]}
          className="mb-6"
        />
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square relative rounded-lg overflow-hidden bg-muted">
              {images[selectedImage] ? (
                <Image
                  src={images[selectedImage]!}
                  alt={product.descripcion}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <span>Sin imagen</span>
                </div>
              )}
            </div>
            {images.length > 1 && images.filter(Boolean).length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.filter(Boolean).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(images.indexOf(img))}
                    className={`aspect-square relative rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === images.indexOf(img) ? "border-primary" : "border-transparent hover:border-primary/50"
                    }`}
                  >
                    <Image src={img!} alt={`Vista ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {product.esDestacado && <Badge className="bg-primary">Destacado</Badge>}
                <Badge variant="secondary">Personalizable</Badge>
              </div>
              <h1 className="text-3xl font-bold mb-2">{product.descripcion}</h1>
              <p className="text-muted-foreground">Código: {product.codigo}</p>
            </div>

            {product.descripcionCorta && <p className="text-lg">{product.descripcionCorta}</p>}

            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary">
                ${Number(product.precioVenta).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              {product.unidadMedida && (
                <span className="text-sm text-muted-foreground">/ {product.unidadMedida}</span>
              )}
            </div>

            {cliente && (
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                <p className="text-sm flex items-center gap-2">
                  <span className="text-muted-foreground">Precio para:</span>
                  <span className="font-semibold text-primary">{cliente.razonSocial}</span>
                </p>
                {cliente.listaPrecioId && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Lista de precios preferencial aplicada
                  </p>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-2">
              <Label>Cantidad</Label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  disabled={cantidad <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(Math.max(1, Number.parseInt(e.target.value) || 1))}
                  className="w-20 text-center"
                />
                <Button variant="outline" size="icon" onClick={() => setCantidad(cantidad + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart */}
            <Button size="lg" className="w-full" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              <ShoppingCart className="mr-2 h-5 w-5" />
              Agregar al Carrito - ${(Number(product.precioVenta) * cantidad).toLocaleString("es-AR")}
            </Button>

            {/* Features */}
            <div className="space-y-2 pt-4 border-t">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>12 meses de garantía</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Metraje real garantizado</span>
              </div>
              {true && (
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Personalización disponible</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Customization Section */}
        <Card className="mb-12">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6">Personalizar Producto</h2>

              <Tabs defaultValue="colors" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="colors">Colores</TabsTrigger>
                  <TabsTrigger value="text">Texto</TabsTrigger>
                  <TabsTrigger value="logo">Logo</TabsTrigger>
                  <TabsTrigger value="dimensions">Medidas</TabsTrigger>
                </TabsList>

                <TabsContent value="colors" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="colorFondo">Color de Fondo</Label>
                    <div className="flex gap-2 flex-wrap">
                      {product.coloresDisponibles.map((color) => (
                        <button
                          key={color}
                          onClick={() => setColorFondo(color)}
                          className={`w-12 h-12 rounded-full border-2 ${
                            colorFondo === color ? "border-primary ring-2 ring-primary ring-offset-2" : "border-border"
                          }`}
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                    <Input
                      id="colorFondo"
                      type="text"
                      placeholder="O ingrese color personalizado (ej: #FF5733)"
                      value={colorFondo}
                      onChange={(e) => setColorFondo(e.target.value)}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="text" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="texto">Texto a Imprimir</Label>
                    <Input
                      id="texto"
                      placeholder="Ej: Mi Empresa - Tel: 123-4567"
                      value={textoPersonalizado}
                      onChange={(e) => setTextoPersonalizado(e.target.value)}
                      maxLength={100}
                    />
                    <p className="text-xs text-muted-foreground">Máximo 100 caracteres</p>
                  </div>
                </TabsContent>

                <TabsContent value="logo" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="logo">Subir Logo o Diseño</Label>
                    <div className="border-2 border-dashed rounded-lg p-8 text-center">
                      <input
                        id="logo"
                        type="file"
                        accept="image/*,.pdf,.ai"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                      <label htmlFor="logo" className="cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        {logoFile ? (
                          <p className="text-sm font-medium">{logoFile.name}</p>
                        ) : (
                          <>
                            <p className="text-sm font-medium mb-1">Haga clic para subir archivo</p>
                            <p className="text-xs text-muted-foreground">Formatos: JPG, PNG, PDF, AI</p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="dimensions" className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ancho">Ancho (mm)</Label>
                      <Input
                        id="ancho"
                        type="number"
                        placeholder="Ej: 48"
                        value={anchoPersonalizado || ""}
                        onChange={(e) => setAnchoPersonalizado(Number.parseInt(e.target.value) || null)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="largo">Largo (metros)</Label>
                      <Input
                        id="largo"
                        type="number"
                        placeholder="Ej: 100"
                        value={largoPersonalizado || ""}
                        onChange={(e) => setLargoPersonalizado(Number.parseInt(e.target.value) || null)}
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="mt-6 space-y-2">
                <Label htmlFor="notas">Notas Adicionales</Label>
                <Textarea
                  id="notas"
                  placeholder="Especificaciones adicionales para su pedido personalizado..."
                  value={notasPersonalizacion}
                  onChange={(e) => setNotasPersonalizacion(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

        {/* Additional Info */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList>
            <TabsTrigger value="description">Descripción</TabsTrigger>
            <TabsTrigger value="specs">Especificaciones</TabsTrigger>
            <TabsTrigger value="warranty">Garantía</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="prose max-w-none">
            <p>{product.descripcion || "Producto de alta calidad fabricado en Argentina."}</p>
            <ul>
              <li>Impresión de alta calidad resistente al roce</li>
              <li>Adhesivo especial para condiciones extremas</li>
              <li>Fabricación nacional con control de calidad</li>
            </ul>
          </TabsContent>

          <TabsContent value="specs" className="space-y-2">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <span className="font-semibold">Código:</span> {product.codigo}
              </div>
              {product.unidadDeMedida && (
                <div>
                  <span className="font-semibold">Unidad:</span> {product.unidadDeMedida}
                </div>
              )}
              <div>
                <span className="font-semibold">Categoría:</span> {product.categoria || "General"}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="warranty" className="space-y-4">
            <p>Todos nuestros productos cuentan con 12 meses de garantía que incluye:</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Metraje real garantizado en todos los rollos</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Calidad de impresión resistente al roce y agentes externos</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Adhesividad garantizada según especificaciones</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Reposición en caso de defectos de fabricación</span>
              </li>
            </ul>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}
