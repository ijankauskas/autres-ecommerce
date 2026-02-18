"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { ProductSkeleton } from "@/components/product-skeleton"
import { Badge } from "@/components/ui/badge"
import { ApiKeyModal } from "@/components/api-key-modal"
import { PreprintedTapeHighlight } from "@/components/preprinted-tape-highlight"
import { PlainTapeHighlight } from "@/components/plain-tape-highlight"
import { productsApi } from "@/lib/api/products"
import type { Articulo } from "@/lib/api/types"
import { CheckCircle2, Truck, Shield, Award } from "lucide-react"

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Articulo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showApiKeyModal, setShowApiKeyModal] = useState(false)

  useEffect(() => {
    const loadProducts = async () => {
      // Check if publicApiKey is set
      const apiKey = typeof window !== "undefined" ? localStorage.getItem("publicApiKey") : null
      if (!apiKey) {
        // Show modal for API key
        setShowApiKeyModal(true)
        setIsLoading(false)
        return
      }

      const response = await productsApi.getFeatured(6)
      console.log(response)
      if (response.data) {
        setFeaturedProducts(response.data.data.slice(0, 6))
      } else if (response.error) {
        console.error("Error loading products:", response.error)
      }
      setIsLoading(false)
    }
    loadProducts()
  }, [])

  const handleApiKeySave = async (apiKey: string) => {
    setIsLoading(true)
    const response = await productsApi.getFeatured(6)
    if (response.data?.data) {
      setFeaturedProducts(response.data.data.slice(0, 6))
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <ApiKeyModal
        open={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
        onSave={handleApiKeySave}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-secondary to-background py-20 lg:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary text-primary-foreground">Fábrica Argentina</Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Cintas Adhesivas con su Logotipo a Todo Color
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                Impresión de alta calidad totalmente resistente al roce o agentes externos. Diseñamos un producto que
                debe cumplir con la premisa "buen adhesivo y bien impreso".
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="text-lg">
                  <Link href="/productos">Ver Catálogo</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg bg-transparent">
                  <Link href="/contacto">Consultar Trabajos Especiales</Link>
                </Button>
              </div>
            </div>

            <div className="relative aspect-square lg:aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <img
                  src="/printed-adhesive-tape-rolls-industrial.jpg"
                  alt="Cintas adhesivas impresas"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PreprintedTapeHighlight className="py-16 bg-background" />

      <PlainTapeHighlight className="py-16 bg-secondary/30" />

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">12 Meses de Garantía</h3>
              <p className="text-sm text-muted-foreground">Metrajes reales garantizados en todos nuestros productos</p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Alta Calidad</h3>
              <p className="text-sm text-muted-foreground">Impresión resistente al roce y agentes externos</p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Personalización Total</h3>
              <p className="text-sm text-muted-foreground">Cualquier color, tamaño y diseño a su medida</p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Re-impresiones en 72hs</h3>
              <p className="text-sm text-muted-foreground">Tiempos de entrega rápidos para su negocio</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Productos Destacados</h2>
            <p className="text-lg text-muted-foreground">Nuestras cintas adhesivas más populares</p>
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No hay productos destacados disponibles</p>
              <Button asChild variant="outline">
                <Link href="/productos">Ver Todos los Productos</Link>
              </Button>
            </div>
          )}

          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/productos">Ver Todos los Productos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Nuestros Productos</h2>
            <p className="text-lg text-muted-foreground">Explore nuestra línea completa de cintas adhesivas</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/productos?categoria=impresas"
              className="group relative overflow-hidden rounded-lg aspect-square bg-muted hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
              <img
                src="/printed-branded-tape.jpg"
                alt="Cintas Impresas"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Cintas Impresas</h3>
                <p className="text-sm opacity-90">Impresión interna hasta 4 colores</p>
              </div>
            </Link>

            <Link
              href="/productos?categoria=empaque"
              className="group relative overflow-hidden rounded-lg aspect-square bg-muted hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
              <img
                src="/packing-tape-boxes.jpg"
                alt="Cintas de Empaque"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Cintas de Empaque</h3>
                <p className="text-sm opacity-90">Todos los anchos y largos</p>
              </div>
            </Link>

            <Link
              href="/productos?categoria=colores"
              className="group relative overflow-hidden rounded-lg aspect-square bg-muted hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
              <img
                src="/colored-adhesive-tape.jpg"
                alt="Cintas de Colores"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Cintas de Colores</h3>
                <p className="text-sm opacity-90">Gran variedad de colores</p>
              </div>
            </Link>

            <Link
              href="/productos?categoria=embalaje"
              className="group relative overflow-hidden rounded-lg aspect-square bg-muted hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
              <img
                src="/stretch-film-packaging.jpg"
                alt="Artículos de Embalaje"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Artículos de Embalaje</h3>
                <p className="text-sm opacity-90">Film stretch, papel, doble faz</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">¿Necesita un Trabajo Especial?</h2>
          <p className="text-lg mb-8 text-pretty max-w-2xl mx-auto opacity-90">
            Realizamos tiradas de pequeño y gran volumen, asesoramiento, diseño y desarrollos urgentes. Consúltenos sin
            compromiso.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contacto">Solicitar Cotización</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Link href="/productos">Ver Catálogo</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
